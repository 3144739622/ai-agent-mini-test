import type { PiniaPluginContext } from 'pinia'

const piniaPersistPlugin = ({ store }: PiniaPluginContext) => {
    // 只对特定的 store 进行持久化处理
    const withPersist = ['menu', 'dict', 'user']
    if (!withPersist.includes(store.$id)) return

    const key = `pinia-${store.$id}`

    // 初始化时从本地存储加载数据
    const storedData = uni.getStorageSync(key)
    if (storedData) {
        store.$patch(storedData)
    }

    // 订阅状态变化并存储到本地
    store.$subscribe((mutation, state) => {
        uni.setStorageSync(key, state)
    })
}

export default piniaPersistPlugin
