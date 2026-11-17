#!/usr/bin/env bash
set -Eeuo pipefail

if [[ "$EUID" -ne 0 ]]; then
  echo "Run this script as root" >&2
  exit 1
fi

deploy_public_key="${1:-}"
if [[ ! "$deploy_public_key" =~ ^ssh-ed25519[[:space:]]+[A-Za-z0-9+/]+={0,2}[[:space:]]+ ]]; then
  echo "Pass the CI deploy user's ssh-ed25519 public key as the first argument" >&2
  exit 2
fi

if ! id dagment-deploy >/dev/null 2>&1; then
  useradd --create-home --home-dir /home/dagment-deploy --shell /bin/bash --gid www-data dagment-deploy
fi

base=/var/www/dagment-ci
install -d -o root -g www-data -m 2750 "$base"
install -d -o root -g www-data -m 2750 "$base/releases"
install -d -o dagment-deploy -g www-data -m 2750 "$base/incoming"

if [[ ! -e "$base/current" ]]; then
  ln -s /var/www/dagment-new "$base/current"
fi

install -d -o root -g root -m 755 /home/dagment-deploy/.ssh
chown dagment-deploy:www-data /home/dagment-deploy/.ssh
chmod 700 /home/dagment-deploy/.ssh
printf 'restrict %s\n' "$deploy_public_key" > /home/dagment-deploy/.ssh/authorized_keys
chown dagment-deploy:www-data /home/dagment-deploy/.ssh/authorized_keys
chmod 600 /home/dagment-deploy/.ssh/authorized_keys

install -d -o root -g root -m 755 /etc/systemd/system/dagment-new.service.d
cat > /etc/systemd/system/dagment-new.service.d/ci.conf <<'EOF'
[Service]
WorkingDirectory=/var/www/dagment-ci/current
EOF

cat > /etc/sudoers.d/dagment-deploy <<'EOF'
dagment-deploy ALL=(root) NOPASSWD: /usr/local/sbin/dagment-deploy *
EOF
chmod 440 /etc/sudoers.d/dagment-deploy
visudo -cf /etc/sudoers.d/dagment-deploy

systemctl daemon-reload
systemctl restart dagment-new.service
systemctl is-active --quiet dagment-new.service
echo "CI deploy user is ready"
