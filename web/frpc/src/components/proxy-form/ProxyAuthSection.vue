<template>
  <ConfigSection :title="t('Authentication')" :readonly="readonly">
    <template v-if="['http', 'tcpmux'].includes(form.type)">
      <div class="field-row three-col">
        <ConfigField :label="t('HTTP User')" type="text" v-model="form.httpUser" :readonly="readonly" />
        <ConfigField :label="t('HTTP Password')" type="password" v-model="form.httpPassword" :readonly="readonly" />
        <ConfigField :label="t('Route By HTTP User')" type="text" v-model="form.routeByHTTPUser" :readonly="readonly" />
      </div>
    </template>
    <template v-if="['stcp', 'sudp', 'xtcp'].includes(form.type)">
      <div class="field-row two-col">
        <ConfigField :label="t('Secret Key')" type="password" v-model="form.secretKey" prop="secretKey" :readonly="readonly" />
        <ConfigField :label="t('Allow Users')" type="tags" v-model="form.allowUsers" :placeholder="t('username')" :readonly="readonly" />
      </div>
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

const form = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})
</script>

<style scoped lang="scss">
@use '@/assets/css/form-layout';
</style>
