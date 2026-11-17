# GitHub Actions deployment

The `Deploy frontend` workflow builds this Nuxt app on pushes to `main`, then activates it on `95.182.90.152`. Pull requests do not deploy.

## One-time server setup

Run `bootstrap-ci.sh` as root with the dedicated CI user's public SSH key as its first argument. Install `dagment-deploy` as `/usr/local/sbin/dagment-deploy` with owner `root:root` and mode `0755` before running the bootstrap script. The bootstrap creates the restricted deployment account, incoming and release directories, a `current` symlink, a narrow sudo rule, and a systemd working-directory override.

## GitHub Actions settings

In the `production` environment (or repository settings), add this secret:

- `DEPLOY_SSH_PRIVATE_KEY`: contents of the matching private key for `dagment-deploy`.

Add these Actions variables:

- `DEPLOY_HOST`: `95.182.90.152`
- `DEPLOY_PORT`: `22`
- `DEPLOY_USER`: `dagment-deploy`
- `DEPLOY_KNOWN_HOSTS`: the verified SSH host-key line for `95.182.90.152`.

The workflow uses the pinned host key supplied here; it does not trust a key scanned during deployment.
