import { defineNuxtConfig } from '@nuxt/bridge'
import { readFileSync } from 'fs'
import { resolve } from 'path'
import $siteConfig from './site-config.js'

export default defineNuxtConfig({
  // Global page headers (https://go.nuxtjs.dev/config-head)
  server: {
    // port: 80,
    // host: '0.0.0.0'
  },
  // modern: 'client',
  bridge: {
    // vite: true,
    capi: true,
    nitro: false,
    transpile: true
  },
  head: {
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      // { property: 'og:title', name: 'title', content: 'Dagment.com' },
      { property: 'og:type', name: 'og:type', content: 'website' },
      { property: 'og:site_name', name: 'og:site_name', content: 'Dagment' },
      { name: 'google-site-verification', content: 'mLP4PO94foW0qo05aCFUj1Yf4pFFI7Z22WanB2o1cs0' }
    ],
    link: [
      // { rel: 'icon', type: 'image/png', href: '/favicon.png' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20,400,0,0'
      }
    ]
  },
  /*
   ** Customize the progress-bar color
   */
  loading: { color: '#5FDC3D' },
  // render: {
  //   etag: false,
  //   static: {
  //     etag: false
  //   }
  // },
  /*
   ** Global CSS
   */
  css: ['@/assets/styles/reset.css', '@/assets/styles/main.css'],
  /*
   ** Plugins to load before mounting the App
   */
  plugins: [
    '@/plugins/axios',
    '@/plugins/inject',
    '@/plugins/core-components.js',
    { src: '~/plugins/client-components.js', ssr: false },
    { src: '~/plugins/directives', ssr: false },
    { src: '~/plugins/material-ui.js', mode: 'client' },
    { src: '~/plugins/client-init.js', mode: 'client' }
  ],

  // Auto import components (https://go.nuxtjs.dev/config-components)
  // components: true,

  router: {
    trailingSlash: true,
    middleware: ['redirect']
  },

  // The custom router does not populate Nuxt's generated routes list.
  generate: {
    crawler: false,
    routes() {
      const sitemap = readFileSync(resolve(__dirname, 'static/sitemap.xml'), 'utf8')
      return Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => new URL(url).pathname)
    }
  },

  serverMiddleware: [],

  // Modules for dev and build (recommended) (https://go.nuxtjs.dev/config-modules)
  buildModules: [
    // https://go.nuxtjs.dev/eslint
    // '@nuxtjs/eslint-module',
    // https://go.nuxtjs.dev/stylelint
    '@nuxtjs/stylelint-module',
    ['@nuxtjs/router', { path: `./router/` }],
    'nuxt-compress',
    // 'nuxt-delay-hydration'
  ],

  delayHydration: {
    debug: process.env.NODE_ENV === 'development'
  },
  /*
   ** Nuxt.js modules
   */
  modules: [
    // '@nuxtjs/eslint-module',
    // '@nuxtjs/gtm',
    // 'nuxt-speedkit',
    [
      '@nuxtjs/axios',
      {
        headers: {
          'content-type': 'application/json'
        }
      }
    ],
    ['cookie-universal-nuxt', { alias: 'cookie' }],
    [
      '@nuxtjs/i18n',
      {
        locales: $siteConfig.locales,
        defaultLocale: $siteConfig.locales[0],
        strategy: 'prefix',
        vueI18n: {
          fallbackLocale: $siteConfig.locales[0]
        }
      }
    ]
  ],

  // speedkit: {
  //   disableNuxtImage: true
  // },

  // gtm: {
  //   id: $siteConfig.GTM_ID
  // },

  /*
   ** Build configuration
   */
  build: {
    // analyze: true,
    extractCSS: true,
    // babel: {
    //   plugins: [
    //     ['@babel/plugin-proposal-private-methods', { loose: true }],
    //     ['@babel/plugin-proposal-private-property-in-object', { loose: true }]
    //   ]
    // },
    extend(config) {
      config.module?.rules.push({
        test: /\.[cm]?js$/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env']
          }
        }
      })
    },
    optimization: {
      splitChunks: {
        chunks: 'all',
        maxSize: 400000
      }
    },
    transpile: ['nanoid', 'chart.js', '@material/web', 'lit'],
    postcss: {
      postcssOptions: {
        plugins: {
          'postcss-import': {},
          'postcss-nested': {},
          'postcss-custom-media': {}
        }
      }
    }
  }
})
