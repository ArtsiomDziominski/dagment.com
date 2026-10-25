module.exports = {
  root: true,
  env: {
    browser: true,
    node: true
  },
  extends: ['@nuxtjs', 'prettier', '@nuxtjs/eslint-config'],
  plugins: ['prettier'],
  rules: {
    'prettier/prettier': ['error'],
    camelcase: 'off',
    'import/order': 'off',
    'vue/require-prop-types': 'off',
    'vue/require-default-prop': 'off',
    'vue/multi-word-component-names': 'off'
  }
}
