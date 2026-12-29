<template>
  <local-autocomplete
    :all-items="valueItems"
    display-attribute-name="display_name"
    :limit="8"
    :display-empty-query="true"
    :value="value"
    @onSelected="onSelected"
    @onBlur="onBlur"
  />
</template>

<script>
    import inputMixin from "../scripts/inputMixin";
    import LocalAutocomplete from "../../autocomplete/LocalAutocomplete.vue";
    import paramsSpecs from "../../../params-specs";
    import { valueItems } from "../scripts/paramItems";

    export default {
        name: 'InputParamValue',
        components: {LocalAutocomplete},
        mixins: [inputMixin],
        computed: {
            valueItems: function () {
                return valueItems(paramsSpecs, this.inputKey);
            },
        },
        methods: {
            onBlur: function () {
                if (this.customOnBlur) return this.customOnBlur();
                this.removeEmptyElementInArray();
                this.inputState.setInput('none');
            },
            onSelected(value, e) {
                if (value.name !== undefined) {
                    this.value = value.name;
                } else {
                    this.value = value;
                }
                if (this.preventNextInput) return;
                this.nextInput(e);
            }
        }
    }
</script>
