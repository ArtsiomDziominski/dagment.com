<template lang="pug">
.flex
  Sidebar

  .grow.overflow-x-auto
    .grow
      .bg-light-1.rounded-2xl
        .terms-component.px-20.py-20(id="section1")
          .pr-10.back-button
            md-icon-button
              md-icon
                svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                  path(d="m330-444 201 201-51 51-288-288 288-288 51 51-201 201h438v72H330Z")

          .flex.column.a-center.terms-info.pb-25
            .w-100
              .mw-700.w-100.lh-24.flex.column.gap-24
                .flex.gap-13.a-center.pb-20.bread-crumbs-wrapper
                  .back-button-mobile
                    md-icon-button.back-btn
                      md-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m330-444 201 201-51 51-288-288 288-288 51 51-201 201h438v72H330Z")
                  .fz-14.bread-crumbs Privacy Policy
              .mw-700.w-100.lh-24.flex.column.gap-24.pt-23
                div.title(v-html="data['section-1'].title").color-black.m-0
                InfoNavMenuMobile(:sections="menu")
                div.lh-24.flex.column.gap-24.pt-22.m-0(v-html="data['section-1']['item-1']")

              section(id="section2").pt-33.info-section
                .mw-700.w-100.lh-24.flex.column.gap-24
                  div.title(v-html="data['section-2'].title").color-black.m-0
                  div.m-0(v-html="data['section-2']['item-1']")  

              section(id="section3").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-24
                  div.title(v-html="data['section-3'].title").color-black.m-0
                  div.m-0(v-html="data['section-3']['item-1']")
                
              section(id="section4").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-4'].title").color-black.m-0
                  ul.pl-10.pr-10
                    li(v-for="(li, index) in data['section-4'].ul" :key="index").flex.gap-15.a-center.mb-15
                      md-icon.li-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m696-312-51-51 81-81H144v-72h582l-81-81 51-51 168 168-168 168Z")
                      div(v-html="li").fz-16
                
              section(id="section5").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-5'].title").color-black.m-0
                  ul.pl-10.pr-10
                    li(v-for="(li, index) in data['section-5'].ul" :key="index").flex.gap-15.a-center.mb-15
                      md-icon.li-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m696-312-51-51 81-81H144v-72h582l-81-81 51-51 168 168-168 168Z")
                      div(v-html="li").fz-16
                
              section(id="section6").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-6'].title").color-black.m-0
                  ul.pl-10.pr-10
                    li(v-for="(li, index) in data['section-6'].ul" :key="index").flex.gap-15.a-center.mb-15
                      md-icon.li-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m696-312-51-51 81-81H144v-72h582l-81-81 51-51 168 168-168 168Z")
                      div(v-html="li").fz-16

              section(id="section7").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-7'].title").color-black.m-0
                  div.lh-24.flex.column.gap-24.m-0(v-html="data['section-7']['item-1']")
                  ul.pl-10.pr-10
                    li(v-for="(li, index) in data['section-7'].ul" :key="index").flex.gap-15.a-center.mb-15
                      md-icon.li-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m696-312-51-51 81-81H144v-72h582l-81-81 51-51 168 168-168 168Z")
                      div(v-html="li").fz-16 
                  div.m-0(v-html="data['section-7']['item-2']")

              section(id="section8").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-8'].title").color-black.m-0
                  div.lh-24.flex.column.gap-24.m-0(v-html="data['section-8']['item-1']")
                  ul.pl-10.pr-10
                    li(v-for="(li, index) in data['section-8'].ul" :key="index").flex.gap-15.a-center.mb-15
                      md-icon.li-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m696-312-51-51 81-81H144v-72h582l-81-81 51-51 168 168-168 168Z")
                      div(v-html="li").fz-16

              section(id="section9").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-9'].title").color-black.m-0
                  div.lh-24.flex.column.gap-24.m-0(v-html="data['section-9']['item-1']")

              section(id="section10").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-10'].title").color-black.m-0
                  ul.pl-10.pr-10
                    li(v-for="(li, index) in data['section-10'].ul" :key="index").flex.gap-15.a-center.mb-15
                      md-icon.li-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m696-312-51-51 81-81H144v-72h582l-81-81 51-51 168 168-168 168Z")
                      div(v-html="li").fz-16

              section(id="section11").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-11'].title").color-black.m-0
                  ul.pl-10.pr-10
                    li(v-for="(li, index) in data['section-11'].ul" :key="index").flex.gap-15.a-center.mb-15
                      md-icon.li-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m696-312-51-51 81-81H144v-72h582l-81-81 51-51 168 168-168 168Z")
                      div(v-html="li").fz-16
                  
              section(id="section12").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-12'].title").color-black.m-0
                  ul.pl-10.pr-10
                    li(v-for="(li, index) in data['section-12'].ul" :key="index").flex.gap-15.a-center.mb-15
                      md-icon.li-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m696-312-51-51 81-81H144v-72h582l-81-81 51-51 168 168-168 168Z")
                      div(v-html="li").fz-16
                  
              section(id="section13").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-13'].title").color-black.m-0
                  ul.pl-10.pr-10
                    li(v-for="(li, index) in data['section-13'].ul" :key="index").flex.gap-15.a-center.mb-15
                      md-icon.li-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m696-312-51-51 81-81H144v-72h582l-81-81 51-51 168 168-168 168Z")
                      div(v-html="li").fz-16
                  
              section(id="section14").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-14'].title").color-black.m-0
                  div.lh-24.flex.column.gap-24.m-0(v-html="data['section-14']['item-1']")
                  ul.pl-10.pr-10
                    li(v-for="(li, index) in data['section-14'].ul" :key="index").flex.gap-15.a-center.mb-15
                      md-icon.li-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m696-312-51-51 81-81H144v-72h582l-81-81 51-51 168 168-168 168Z")
                      div(v-html="li").fz-16
                  div.m-0(v-html="data['section-14']['item-2']")
              
              section(id="section15").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-15'].title").color-black.m-0
                  div.lh-24.flex.column.gap-24.m-0(v-html="data['section-15']['item-1']")
                  ul.pl-10.pr-10
                    li(v-for="(li, index) in data['section-15'].ul" :key="index").flex.gap-15.a-center.mb-15
                      md-icon.li-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m696-312-51-51 81-81H144v-72h582l-81-81 51-51 168 168-168 168Z")
                      div(v-html="li").fz-16
                  div.m-0(v-html="data['section-15']['item-2']")

              section(id="section16").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-16'].title").color-black.m-0
                  div.lh-24.flex.column.gap-24.m-0(v-html="data['section-16']['item-1']")
                  ul.pl-10.pr-10
                    li(v-for="(li, index) in data['section-16'].ul" :key="index").flex.gap-15.a-center.mb-15
                      md-icon.li-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m696-312-51-51 81-81H144v-72h582l-81-81 51-51 168 168-168 168Z")
                      div(v-html="li").fz-16
                  div.m-0(v-html="data['section-16']['item-2']")
                  
              section(id="section18").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-18'].title").color-black.m-0
                  div.lh-24.flex.column.gap-24.m-0(v-html="data['section-18']['item-1']")
                  
              section(id="section19").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-19'].title").color-black.m-0
                  div.lh-24.flex.column.gap-24.m-0(v-html="data['section-19']['item-1']")
                  
              section(id="section20").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-20'].title").color-black.m-0
                  div.lh-24.flex.column.gap-24.m-0(v-html="data['section-20']['item-1']")
                  
              section(id="section21").pt-30.info-section
                .mw-700.w-100.lh-24.flex.column.gap-20
                  div.title(v-html="data['section-21'].title").color-black.m-0
                  div.lh-24.flex.column.gap-24.m-0(v-html="data['section-21']['item-1']")
          InfoNavMenu(:sections="menu")
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import data from './privacy-policy-data'
import InfoNavMenu from '../info-nav-menu.vue'
import InfoNavMenuMobile from '../info-nav-menu-mobile.vue'

export default {
  name: 'InfoPrivacyPolicy',
  components: {
    Sidebar,
    InfoNavMenu,
    InfoNavMenuMobile
  },
  head() {
    return {
      meta: [
        {
          name: 'robots',
          content: 'noindex'
        }
      ]
    }
  },
  data() {
    return {
      data: data,
      menu: [
        {
          name: 'Back to top',
          href: '#section1'
        },
        {
          name: '1. About Us',
          href: '#section2'
        },
        {
          name: '2. Types of Information We Collect',
          href: '#section3'
        },
        {
          name: '3. How We Use Your Information',
          href: '#section7'
        },
        {
          name: '4. Legal Bases for Processing (GDPR and other international users)',
          href: '#section8'
        },
        {
          name: '5. Disclosure of Information',
          href: '#section9'
        },
        {
          name: '6. International Data Transfers',
          href: '#section14'
        },
        {
          name: '7. Your Rights and Choices',
          href: '#section15'
        },
        {
          name: '8. Data Retention',
          href: '#section16'
        },
        {
          name: '9. Security Measures',
          href: '#section17'
        },
        {
          name: '10. Children’s Privacy',
          href: '#section18'
        },
        {
          name: '11. Third-Party Links and Tools',
          href: '#section19'
        },
        {
          name: '12. Changes to This Privacy Policy',
          href: '#section20'
        },
        {
          name: '13. Contact Information',
          href: '#section21'
        }
      ]
    }
  }
}
</script>

<style scoped>
p {
  letter-spacing: 0.1px;
  word-break: keep-all;
}
md-outlined-button {
  --md-outlined-button-label-text-color: var(--color-gray-5);
  --md-outlined-button-hover-label-text-color: var(--color-gray-5);
  --md-outlined-button-pressed-label-text-color: var(--color-gray-5);
  --md-outlined-button-focus-label-text-color: var(--color-gray-5);
  --md-outlined-button-icon-color: var(--color-gray-5);
  --md-outlined-button-hover-icon-color: var(--color-gray-5);
  --md-outlined-button-pressed-icon-color: var(--color-gray-5);
  --md-outlined-button-focus-icon-color: var(--color-gray-5);
}
md-icon.li-icon {
  width: 15px;
}
</style>
