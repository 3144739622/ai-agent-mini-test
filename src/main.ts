// Extend the Uni type to include onAppRoute
declare global {
    interface Uni {
        onAppRoute(callback: (res: { page?: { window: { page_content?: string } } }) => void): void
    }
}

import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPersistPlugin from './stores/persistPlugin'
import { intercept } from './utils/intercept'

import App from './App.vue'
export function createApp() {
    const app = createSSRApp(App)
    const pinia = createPinia()

    // 注册持久化插件
    pinia.use(piniaPersistPlugin)

    // 权限校验
    uni.onAppRoute((res: any) => {
        intercept(res)
    })

    app.use(pinia)
    return {
        app,
    }
}
