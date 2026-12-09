<template>
  <!-- One option of a call in Settings as code: its name, and its value as an input (a select
       when the option has `choices`). A changed value is lit; what is not used says why. -->
  <div class='line indent' :class='{changed: value !== option.value, unused: !!unused}'>
    <label class='prop' :for='"code-" + option.key'>{{option.key}}</label>:
    <span class='hit'><select v-if='option.choices' :id='"code-" + option.key' class='value str' :value='value'
      :aria-describedby='"code-help-" + option.key'
      @change='$emit("set", option.key, $event.target.value)' @focus='focused = true' @blur='focused = false'>
      <option v-for='choice in option.choices' :key='choice' :value='choice'>'{{choice}}'</option>
    </select><input v-else :id='"code-" + option.key' class='value num' type='text'
      :inputmode='option.signed ? "text" : "decimal"' autocomplete='off' spellcheck='false' enterkeyhint='done'
      :aria-describedby='"code-help-" + option.key'
      :value='value' :style='widthOf(value)'
      @input='setNumber' @change='revert' @focus='focus' @blur='focused = false'></span>,<span
      v-if='unused' class='comment'> // {{unused}}</span>
  </div>
  <!-- Always in the page, so screen readers find it through aria-describedby; shown on focus -->
  <div :id='"code-help-" + option.key' class='line indent comment help' :hidden='!focused'>// {{help}}</div>
</template>

<script>
export default {
  emits: ['set'],
  props: {
    // {key, value (the default), choices?, signed?, integer?}
    option: Object,
    value: [Number, String],
    // why the option is not used now, or ''
    unused: String,
    help: String
  },
  data() {
    return {focused: false};
  },
  methods: {
    // An input as wide as its text, like the code around it
    widthOf(value) {
      return {width: `calc(${Math.max(1, String(value).length)}ch + 6px)`};
    },
    setNumber(e) {
      let text = e.target.value.trim().replace(',', '.');
      Object.assign(e.target.style, this.widthOf(e.target.value));
      let value = Number(text);
      if (text === '' || text === '-' || !Number.isFinite(value)) return;
      if (this.option.integer) value = Math.round(value);
      this.$emit('set', this.option.key, value);
    },
    // What doesn't parse goes back to the value in use when the field is left
    revert(e) {
      e.target.value = this.value;
      Object.assign(e.target.style, this.widthOf(e.target.value));
    },
    focus(e) {
      this.focused = true;
      if (e && e.target.select) e.target.select();
    }
  }
};
</script>
