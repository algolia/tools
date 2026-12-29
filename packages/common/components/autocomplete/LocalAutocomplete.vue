<template>
  <autocomplete
    :items="items"
    :refine="refine"
    :value="value"
    :display-empty-query="displayEmptyQuery"
    :empty-search-for-query-equals-value="true"
    v-on="$listeners"
  >
    <template #item="{ item }">
      <span
        v-for="(part, index) in highlightParts(item[displayAttributeName], query)"
        :key="index"
        :class="{ 'font-bold': part.highlighted }"
      >{{ part.value }}</span>
    </template>
  </autocomplete>
</template>

<script>
import Autocomplete from "./Autocomplete.vue";
import { highlightParts, searchItems } from "../params/scripts/paramItems";

export default {
    name: 'LocalAutocomplete',
    components: {Autocomplete},
    props: {
        allItems: {
            type: Array,
            required: true,
        },
        displayAttributeName: {
            type: String,
            required: true,
        },
        limit: {
            type: Number,
            required: true,
        },
        value: {
            type: [String, Number, Boolean, Object],
            default: '',
        },
        displayEmptyQuery: {
            type: Boolean,
            default: false,
        },
    },
    data: function () {
        return {
            query: '',
        };
    },
    computed: {
        items: function () {
            return searchItems(this.allItems, this.query, this.displayAttributeName, this.limit);
        },
    },
    methods: {
        highlightParts,
        refine: function (query) {
            this.query = query || '';
        },
    },
}
</script>
