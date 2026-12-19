import { createApp } from 'vue'
import { createPinia } from 'pinia'
import 'element-plus/theme-chalk/dark/css-vars.css'
import App from './App.vue'
import router from './router'
import { registerMessages } from '@shared/i18n'
import zhCN from './locales/zh-CN'

import './assets/css/var.css'
import './assets/css/dark.css'

registerMessages('zh-CN', zhCN)

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
