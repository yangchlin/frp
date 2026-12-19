<template>
  <!-- Name / Type / Enabled -->
  <div v-if="!readonly" class="field-row three-col">
    <el-form-item :label="t('Name')" prop="name" class="field-grow">
      <el-input
        v-model="form.name"
        :disabled="editing || readonly"
        placeholder="my-proxy"
      />
    </el-form-item>
    <ConfigField
      :label="t('Type')"
      type="select"
      v-model="form.type"
      :disabled="editing"
      :options="PROXY_TYPES.map((type) => ({ label: type.toUpperCase(), value: type }))"
      prop="type"
    />
    <el-form-item :label="t('Enabled')" class="switch-field">
      <el-switch v-model="form.enabled" size="small" />
    </el-form-item>
  </div>
  <div v-else class="field-row three-col">
    <ConfigField :label="t('Name')" type="text" :model-value="form.name" readonly class="field-grow" />
    <ConfigField :label="t('Type')" type="text" :model-value="form.type.toUpperCase()" readonly />
    <ConfigField :label="t('Enabled')" type="switch" :model-value="form.enabled" readonly />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { t } from '@shared/i18n'
import { PROXY_TYPES, type ProxyFormData } from '../../types'
import ConfigField from '../ConfigField.vue'
import { t } from '@shared/i18n'

const props = withDefaults(defineProps<{
  modelValue: ProxyFormData
  readonly?: boolean
  editing?: boolean
}>(), { readonly: false, editing: false })

const emit = defineEmits<{ 'update:modelValue': [value: ProxyFormData] }>()

const form = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})
</script>

<style scoped lang="scss">
@use '@/assets/css/form-layout';
</style>
