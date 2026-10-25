<template lang="pug">
.terms-code
  .container
    .header Datasets object
    .code-container
      .line-numbers
        span(v-for="n in 32" :key="n") {{ n }}
      .code-content
        | {
        |     
        span.key "data"
        | : {
        |         
        span.key "id"
        | : 
        span.number 238
        | ,
        |         
        span.key "created_at"
        | : 
        span.string "2024-11-30"
        | ,
        |         
        span.key "parent_dataset"
        | : {
        |             
        span.key "id"
        | : 
        span.number 170
        | ,
        |             
        span.key "name"
        | : 
        span.string "Active Corporations since 1800"
        | ,
        |             
        span.key "status"
        | : 
        span.boolean false
        |         
        |         },
        |         
        span.key "name"
        | : 
        span.string "Registered Agents"
        | ,
        |         
        span.key "description"
        | : 
        span.string "List of agents associated with active corporations"
        | ,
        |         
        span.key "update_frequency"
        | : 
        span.number 30
        | ,
        |         
        span.key "source_update_frequency"
        | : 
        span.number 7
        | ,
        |         
        span.key "source_trust_level"
        | : 
        span.string "highest"
        | ,
        |         
        span.key "location"
        | : {
        |             
        span.key "id"
        | : 
        span.number 8402
        | ,
        |             
        span.key "uri"
        | : 
        span.string "new-york"
        | ,
        |             
        span.key "name"
        | : 
        span.string "New York"
        | ,
        |             
        span.key "status"
        | : 
        span.boolean false
        | ,
        |             
        span.key "parent_location"
        | : {
        |                 
        span.key "id"
        | : 
        span.number 234
        | ,
        |                 
        span.key "uri"
        | : 
        span.string "united-states"
        | ,
        |                 
        span.key "name"
        | : 
        span.string "United States"
        |                 
        |             } 
        |         },
        |         
        span.key "update_queue"
        | : {
        |             
        span.key "next_updated_at"
        | : 
        span.string "2024-12-07"
        | ,
        |             
        span.key "last_updated_at"
        | : 
        span.string "2024-10-27"
        | ,
        |             
        span.key "result"
        | : 
        span.string "success"
        |             
        |         }
        |     }
        | }
</template>

<script>
export default {
  name: 'JsonFormatter',
  props: {
    jsonData: {
      type: Object,
      default: null
    },
    title: {
      type: String,
      default: 'Datasets object'
    }
  }
}
</script>
