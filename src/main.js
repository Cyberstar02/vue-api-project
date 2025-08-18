// sayfullah's API project
import { createApp } from 'vue'
import App from './App.vue'
import naive from 'naive-ui'
import 'quill/dist/quill.snow.css'

const app = createApp(App)
app.use(naive)
app.mount('#app')
