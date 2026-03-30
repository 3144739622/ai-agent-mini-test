const isPro: boolean = process.env.NODE_ENV === 'production'
const proUrl: string = 'https://crm.pisenb2b.com'
// const devUrl: string = 'http://192.168.22.36:28100' // 任博
// const devUrl: string = 'http://192.168.22.57:28100' // 鹏飞
const devUrl: string = 'https://crmtest.pisenb2b.com' // 测试环境
// const devUrl: string = 'http://192.168.22.86:28100' // 丹风
// const devUrl: string = 'http://192.168.6.158:8080' // 测试环境
export const baseURL: string = isPro ? proUrl : proUrl

// glz 测试
//export const baseURL: string = 'http://8.137.80.216:28100'
