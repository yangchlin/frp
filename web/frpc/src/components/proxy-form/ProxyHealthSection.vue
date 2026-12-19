<template>
  <ConfigSection :title="t('Health Check')" collapsible :readonly="readonly" :has-value="!!form.healthCheckType">
    <div class="field-row two-col">
      <ConfigField :label="t('Type')" type="select" v-model="form.healthCheckType"
<<<<<<< Updated upstream
        :options="[{ label: t('Disabled'), value: '' }, { label: 'TCP', value: 'tcp' }, { label: 'HTTP', value: 'http' }]" :readonly="readonly" />
=======
        :options="healthCheckTypeOptions" :readonly="readonly" />
>>>>>>> Stashed changes
      <div></div>
    </div>
    <template v-if="form.healthCheckType">
      <div class="field-row three-col">
        <ConfigField :label="t('Timeout (s)')" type="number" v-model="form.healthCheckTimeoutSeconds" :min="1" :readonly="readonly" />
        <ConfigField :label="t('Max Failed')" type="number" v-model="form.healthCheckMaxFailed" :min="1" :readonly="readonly" />
        <ConfigField :label="t('Interval (s)')" type="number" v-model="form.healthCheckIntervalSeconds" :min="1" :readonly="readonly" />
      </div>
      <template v-if="form.healthCheckType === 'http'">
        <ConfigField :label="t('Path')" type="text" v-model="form.healthCheckPath" prop="healthCheckPath" placeholder="/health" :readonly="readonly" />
        <ConfigField :label="t('HTTP Headers')" type="kv" v-model="healthCheckHeaders" :key-placeholder="t('Header')" :value-placeholder="t('Value')" :readonly="readonly" />
      </template>
    </template>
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

const healthCheckTypeOptions = computed(() => [
  { label: t('Disabled'), value: '' },
  { label: 'TCP', value: 'tcp' },
  { label: 'HTTP', value: 'http' },
])

const form = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})

const healthCheckHeaders = computed({
  get() {
    return form.value.healthCheckHTTPHeaders.map((h) => ({ key: h.name, value: h.value }))
  },
  set(val: Array<{ key: string; value: string }>) {
    form.value.healthCheckHTTPHeaders = val.map((h) => ({ name: h.key, value: h.value }))
  },
})
</script>

<style scoped lang="scss">
@use '@/assets/css/form-layout';
</style>
