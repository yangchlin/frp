<template>
  <ConfigSection :title="t('Connection')" :readonly="readonly">
    <div class="field-row two-col">
      <ConfigField :label="t('Server Name')" type="text" v-model="form.serverName" prop="serverName"
        :placeholder="t('Name of the proxy to visit')" :readonly="readonly" />
      <ConfigField :label="t('Server User')" type="text" v-model="form.serverUser"
        :placeholder="t('Leave empty for same user')" :readonly="readonly" />
    </div>
    <ConfigField :label="t('Secret Key')" type="password" v-model="form.secretKey"
      :placeholder="t('Shared secret')" :readonly="readonly" />
    <div class="field-row two-col">
      <ConfigField :label="t('Bind Address')" type="text" v-model="form.bindAddr"
        placeholder="127.0.0.1" :readonly="readonly" />
      <ConfigField :label="t('Bind Port')" type="number" v-model="form.bindPort"
        :min="bindPortMin" :max="65535" prop="bindPort" :readonly="readonly"
        :tip="bindPortTip" />
    </div>
  </ConfigSection>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { t } from '@shared/i18n'
import type { VisitorFormData } from '../../types'
import ConfigSection from '../ConfigSection.vue'
import ConfigField from '../ConfigField.vue'
import { t } from '@shared/i18n'

const props = withDefaults(defineProps<{
  modelValue: VisitorFormData
  readonly?: boolean
}>(), { readonly: false })

const emit = defineEmits<{ 'update:modelValue': [value: VisitorFormData] }>()

const form = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})

const bindPortMin = computed(() => (form.value.type === 'sudp' ? 1 : undefined))
const bindPortTip = computed(() => form.value.type === 'sudp'
  ? ''
  : t('Use -1 to skip the local listener when connections come from another visitor or plugin.'))
</script>

<style scoped lang="scss">
@use '@/assets/css/form-layout';
</style>
