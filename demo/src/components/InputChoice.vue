<template>
<div class='block'>
  <div class='row'>
    <span class='col' :id='id'>{{label}}</span>
    <div class='col choice'>
      <div class='switch' role='group' :aria-labelledby='id'>
        <button type='button' v-for='option in options' :key='option.value'
          :aria-pressed='modelValue === option.value ? "true" : "false"'
          @click='$emit("update:modelValue", option.value)'>{{option.label}}</button>
      </div>
    </div>
    <help-icon @show='helpVisible = !helpVisible' :class='{open: helpVisible}' :label='label' :expanded='helpVisible' :controls='id + "-help"'></help-icon>
  </div>
  <div class='row help' v-if='helpVisible' :id='id + "-help"'>
    <slot></slot>
  </div>
</div>
</template>
<script>
import HelpIcon from './HelpIcon.vue';

let ids = 0;

// One of a few values, as a row of buttons: [{value, label}], values are numbers
export default {
  components: {
    HelpIcon
  },
  emits: ['update:modelValue'],
  props: {
    label: String,
    modelValue: Number,
    options: Array,
  },
  data() {
    return {
      // links the label, the buttons and their help
      id: 'choice-' + (++ids),
      helpVisible: false
    }
  }
}
</script>
