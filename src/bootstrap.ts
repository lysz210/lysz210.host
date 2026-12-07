import { createApp } from 'vue';
import { i18n } from './i18n.ts';
import { router } from './router.ts';
import App from './App.vue';
import './styles/globals.css';

createApp(App).use(router).use(i18n).mount('#root');
