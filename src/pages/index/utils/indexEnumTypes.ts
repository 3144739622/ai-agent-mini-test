export interface MenuItem {
    icon: string
    text: string
    permission?: string
    path?: string
    handle?: string // navigate: 跳转; scan: 扫码
    fn?: function //独立的处理方法
}
