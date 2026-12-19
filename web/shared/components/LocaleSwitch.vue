<template>
  <el-dropdown trigger="click" @command="handleCommand">
    <button
      type="button"
      class="locale-switch"
      :title="t('Switch language')"
      :aria-label="t('Switch language')"
    >
      <span class="locale-switch-text">
        {{ locale === 'zh-CN' ? '中文' : 'EN' }}
      </span>
      <el-icon class="locale-switch-arrow"><ArrowDown /></el-icon>
    </button>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item command="zh-CN" :disabled="locale === 'zh-CN'">
          简体中文
        </el-dropdown-item>
        <el-dropdown-item command="en-US" :disabled="locale === 'en-US'">
          English
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { ElDropdown, ElDropdownItem, ElDropdownMenu } from 'element-plus'
import { ArrowDown } from '@element-plus/icons-vue'
import { locale, setLocale, t } from '@shared/i18n'
import type { Locale } from '@shared/i18n'

const handleCommand = (command: string) => {
  setLocale(command as Locale)
}
</script>

<style scoped>
.locale-switch {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding: 0 8px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--el-text-color-regular, #606266);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  transition: all 0.15s ease;
}

.locale-switch:hover {
  background: rgba(127, 127, 127, 0.12);
  color: var(--el-text-color-primary, #303133);
}

.locale-switch-arrow {
  font-size: 10px;
}
</style>
