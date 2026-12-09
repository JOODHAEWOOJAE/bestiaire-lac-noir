import './main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useCreatureStore } from './stores/creatures'

const pinia = createPinia()

const app = createApp(App)

app.use(pinia)
app.use(router)

useCreatureStore(pinia)

app.mount('#app')