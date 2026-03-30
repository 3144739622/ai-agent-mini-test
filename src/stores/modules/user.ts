import { defineStore } from 'pinia'
import type { LoginUserVO } from '@/service/user'
import UserService from '@/service/user'

export const useUserStore = defineStore('user', {
    state: () => ({
        userInfo: {},
    }),
    actions: {
        async initUserInfo() {
            const { data } = await UserService.getUserInfo()
            this.userInfo = data
        },
        setUserInfo(user: LoginUserVO) {
            console.log('setUserInfo', user)
            this.userInfo = user
        },
        getUserInfo() {
            console.log('getUserInfo', this.userInfo)
            return this.userInfo
        },
        clear_token() {
            // Add logic to clear token-related state
        },
        clear_userInfo() {
            // Add logic to clear token-related state
        },
        login(username: string, password: string) {
            // 登录逻辑
            console.log(`Logging in with username: ${username}`)
            // ...existing code...
        },
    },
})
