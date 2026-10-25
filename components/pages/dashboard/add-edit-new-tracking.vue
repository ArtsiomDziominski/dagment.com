<template lang="pug">
.add-edit-tracking-component
  .mb-30
    .block-title.mb-25 Monitoring name
    .body-section
      .fields-container.flex.wrap
        .field.single
          vInput(v-model="trackName")

  .block-title.mb-25 Settings
  .flex.column(v-for="(section, sectionIndex) in model" :key="sectionIndex")
    .mb-20.fw-700 {{ section.step }}
    .fields-container.flex.wrap
      .field(v-for="(item, index) in section.titles")
        .mb-15 {{ item }}

        vCheckbox(v-if="section.fields[index] === 'checkbox'" v-model="section.values[index]")
        vInput(v-if="section.fields[index] === 'input'" v-model="section.values[index]")
        vInput(
          v-if="section.fields[index] === 'number_input'"
          v-model="section.values[index]"
          type="number"
        )
        vSelect(
          v-if="section.fields[index] === 'select'"
          :options="setItems(section.items[index])"
          v-model="section.values[index]"
        )
        vSelect(
          v-if="section.fields[index] === 'single_select'"
          single
          :options="setItems(section.items[index])"
          v-model="section.values[index]"
        )
        vDynamicSelect(
          v-if="section.fields[index] === 'dynamicSelect'"
          :items="section.items[index]"
          v-model="section.values[index]"
          @request="setDynamicItems($event, section.requests[index], sectionIndex, index)"
        )
        client-only(v-if="section.fields[index] === 'datepicker'")
          vDatepicker(
            v-model="section.values[index]"
            placeholder="Any value"
            format="yyyy-MM-dd"
            :clear-button="true"
            input-class="datepicker-input"
            wrapper-class="datepicker-wrapper"
          )
  vButton(theme="green" size="1" @click="save") Complete and Save
</template>

<script>
import { mapState } from 'vuex'

import trackingModel from '@/helpers/data/tracking/new/model/model'
import trackingSettings from '@/helpers/data/tracking/new/settings/settings'

export default {
  name: 'TrackingNewComponent',
  data() {
    return {
      trackName: '',
      pageType: null,
      model: null,
      settings: null
    }
  },
  computed: {
    ...mapState({
      currentItem: (state) => state.tracking.currentItem,
      // countries: state => state.uno.Countries,
      Categories: (state) => state.uno.Categories,
      Classes: (state) => state.uno.Classes,
      LandTypes: (state) => state.uno.LandTypes,
      LandUses: (state) => state.uno.LandUses,
      PropertyUses: (state) => state.uno.PropertyUses,
      Types: (state) => state.uno.Types
    }),
    entityType: ({ $entity }) => $entity().type
  },
  created() {
    const routePath = this.$route.path
    if (routePath.includes('add')) this.pageType = 'add'
    else if (routePath.includes('edit')) this.pageType = 'edit'
    this.init()
  },
  methods: {
    init() {
      this.model = JSON.parse(JSON.stringify(trackingModel(this.entityType)))
      const funcs = {
        add: () => (this.settings = JSON.parse(JSON.stringify(trackingSettings(this.entityType)))),
        edit: () => {
          this.trackName = this.currentItem.name
          this.settings = JSON.parse(JSON.stringify(this.currentItem.settings))
          this.model.forEach((section, modelIndex) =>
            section.keys.forEach((key, index) => {
              if (section.name === 'indicators') {
                this.model[modelIndex].values[index] = !!this.settings.indicators[index].value
              } else if (section.name === 'real_estate_indicators') {
                this.model[modelIndex].values[index] =
                  !!this.settings.real_estate_indicators[index].value
              } else {
                this.setValues(
                  Array.isArray(section.name)
                    ? this.settings[section.name[index]]
                    : this.settings[section.name],
                  modelIndex,
                  key,
                  index,
                  true
                )
              }
            })
          )
        }
      }

      funcs[this.pageType]()
    },
    setItems(items) {
      return typeof items === 'string' ? this[items] : items
    },
    async setDynamicItems(q, actionName, section, index) {
      const data = await this.$store.dispatch(`requests/${actionName}`, {
        params: {
          q,
          arrays: 'translations'
        }
      })

      this.$set(this.model[section].items, index, data)
    },
    save() {
      if (!this.trackName) return

      this.model.forEach((section) =>
        section.keys.forEach((key, index) => {
          if (section.name === 'indicators') {
            this.settings.indicators[index].value = section.values[index]
          } else if (section.name === 'real_estate_indicators') {
            this.settings.real_estate_indicators[index].value = section.values[index]
          } else if (section.fields[index] === 'dynamicSelect') {
            this.setSettings(
              this.settings[section.name],
              key,
              section.values[index].map((e) => e.id)
            )
          } else {
            this.setSettings(this.settings[section.name], key, section.values[index])
          }
        })
      )

      const funcs = {
        add: () => {
          this.$api('postNewTracking', {
            data: {
              type: this.$entity().type,
              name: this.trackName,
              settings: this.settings
            }
          })
            .then(() => {
              this.$setNotice('success', 'New monitoring was successully created!')
              this.$store.dispatch('tracking/getNewTracks', {
                params: {
                  status: 'active,inactive',
                  type: this.$entity().type
                }
              })
              setTimeout(() => {
                this.$router.push(
                  this.localePath(`/dashboard/tracking/new/${this.$route.params.type}/`)
                )
              }, 1000)
            })
            .catch(() => {
              this.$setNotice('error', 'Something went wrong!')
            })
        },
        edit: () => {
          this.$api('patchNewTrackings', {
            id: this.currentItem.id,
            data: {
              type: this.$entity().type,
              name: this.trackName,
              settings: this.settings
            }
          })
            .then(() => {
              this.$setNotice('success', 'Tracking was successully edited!')
              this.$store.dispatch('tracking/getNewTracks', {
                params: {
                  status: 'active,inactive',
                  type: this.$entity().type
                }
              })
              setTimeout(() => {
                this.$router.push(
                  this.localePath(`/dashboard/tracking/new/${this.$route.params.type}/`)
                )
              }, 1000)
            })
            .catch(() => {
              this.$setNotice('error', 'Something went wrong!')
            })
        }
      }

      funcs[this.pageType]()
    },
    setSettings(o, key, value) {
      if (Array.isArray(o)) {
        o.forEach((e) => {
          this.setSettings(e, key, value)
        })
      } else if (typeof o === 'object') {
        if (Object.prototype.hasOwnProperty.call(o, key)) {
          if (Array.isArray(o[key])) {
            if (Array.isArray(value)) {
              o[key] = value
            } else {
              o[key] = value ? value.split(',') : []
            }
          } else {
            o[key] = value
          }
        } else {
          for (const p in o) {
            // if (Array.isArray(o[p])) {
            this.setSettings(o[p], key, value)
            // }
          }
        }
      }
    },
    async setValues(o, modelIndex, key, index, isInit = false) {
      if (Array.isArray(o)) {
        o.forEach((e) => {
          this.setValues(e, modelIndex, key, index, isInit)
        })
      } else if (typeof o === 'object') {
        if (Object.prototype.hasOwnProperty.call(o, key)) {
          if (Array.isArray(o[key])) {
            if (Array.isArray(this.model[modelIndex].values[index])) {
              if (this.model[modelIndex].fields[index] === 'dynamicSelect') {
                const data = await this.$store.dispatch(
                  `requests/${this.model[modelIndex].requests[index]}`,
                  {
                    params: {
                      id: o[key].join('|'),
                      arrays: 'translations'
                    }
                  }
                )
                if (isInit) {
                  this.$set(this.model[modelIndex].items, index, data)
                }
                this.model[modelIndex].values[index] = data
              } else {
                this.model[modelIndex].values[index] = o[key]
              }
            } else {
              this.model[modelIndex].values[index] = o[key].join(', ')
            }
          } else {
            this.model[modelIndex].values[index] = o[key]
          }
        } else {
          for (const p in o) {
            this.setValues(o[p], modelIndex, key, index, isInit)
          }
        }
      }
    }
  }
}
</script>
