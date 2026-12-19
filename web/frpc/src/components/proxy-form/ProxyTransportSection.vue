<template>
  <ConfigSection :title="t('Transport')" collapsible :readonly="readonly"
    :has-value="form.useEncryption || form.useCompression || !!form.bandwidthLimit || (!!form.bandwidthLimitMode && form.bandwidthLimitMode !== 'client') || !!form.proxyProtocolVersion">
    <div class="field-row two-col">
      <ConfigField :label="t('Use Encryption')" type="switch" v-model="form.useEncryption" :readonly="readonly" />
      <ConfigField :label="t('Use Compression')" type="switch" v-model="form.useCompression" :readonly="readonly" />
    </div>
    <div class="field-row three-col">
      <ConfigField :label="t('Bandwidth Limit')" type="text" v-model="form.bandwidthLimit" placeholder="1MB" :tip="t('e.g., 1MB, 500KB')" :readonly="readonly" />
      <ConfigField :label="t('Bandwidth Limit Mode')" type="select" v-model="form.bandwidthLimitMode"
<<<<<<< Updated upstream
        :options="[{ label: t('Client'), value: 'client' }, { label: t('Server'), value: 'server' }]" :readonly="readonly" />
      <ConfigField :label="t('Proxy Protocol Version')" type="select" v-model="form.proxyProtocolVersion"
        :options="[{ label: t('None'), value: '' }, { label: 'v1', value: 'v1' }, { label: 'v2', value: 'v2' }]" :readonly="readonly" />
=======
        :options="bandwidthLimitModeOptions" :readonly="readonly" />
      <ConfigField :label="t('Proxy Protocol Version')" type="select" v-model="form.proxyProtocolVersion"
        :options="proxyProtocolVersionOptions" :readonly="readonly" />
>>>>>>> Stashed changes
    </div>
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

const bandwidthLimitModeOptions = computed(() => [
  { label: t('Client'), value: 'client' },
  { label: t('Server'), value: 'server' },
])

const proxyProtocolVersionOptions = computed(() => [
  { label: t('None'), value: '' },
  { label: 'v1', value: 'v1' },
  { label: 'v2', value: 'v2' },
])

const form = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})
</script>

<style scoped lang="scss">
@use '@/assets/css/form-layout';
</style>
