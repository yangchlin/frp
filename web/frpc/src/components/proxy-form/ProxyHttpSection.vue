<template>
  <ConfigSection :title="t('HTTP Options')" collapsible :readonly="readonly"
    :has-value="form.locations.length > 0 || !!form.hostHeaderRewrite || form.requestHeaders.length > 0 || form.responseHeaders.length > 0">
    <ConfigField :label="t('Locations')" type="tags" v-model="form.locations" placeholder="/path" :readonly="readonly" />
    <ConfigField :label="t('Host Header Rewrite')" type="text" v-model="form.hostHeaderRewrite" :readonly="readonly" />
    <ConfigField :label="t('Request Headers')" type="kv" v-model="form.requestHeaders" :key-placeholder="t('Header')" :value-placeholder="t('Value')" :readonly="readonly" />
    <ConfigField :label="t('Response Headers')" type="kv" v-model="form.responseHeaders" :key-placeholder="t('Header')" :value-placeholder="t('Value')" :readonly="readonly" />
  </ConfigSection>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { t } from '@shared/i18n'
import type { ProxyFormData } from '../../types'
import ConfigSection from '../ConfigSection.vue'
import ConfigField from '../ConfigField.vue'
import { t } from '@shared/i18n'

const props = withDefaults(defineProps<{
  modelValue: ProxyFormData
  readonly?: boolean
}>(), { readonly: false })

const emit = defineEmits<{ 'update:modelValue': [value: ProxyFormData] }>()

const form = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})
</script>

<style scoped lang="scss">
@use '@/assets/css/form-layout';
</style>
