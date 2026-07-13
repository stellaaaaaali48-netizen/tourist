import { createApp } from 'vue'
import router from './router'
import App from './App.vue'
import 'leaflet/dist/leaflet.css'
import './assets/main.css'

createApp(App).use(router).mount('#app')
