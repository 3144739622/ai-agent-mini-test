export const intercept = (res: any) => {
    console.log(res)
    if (res.query && res.query.we_h5_token) {
        // qw_h5_token是企微H5页面携带参数打开小程序携带的token，和小程序的token同效
        uni.setStorageSync('authorization_token', res.query.we_h5_token)
    }

    // if (res.path == 'pages/login/login') {
    //     // 登录页不受限制
    //     return
    // }
    if (res.path == 'pages/flash/haibo/detail') {
        // 海博订单详情页不受限制
        return
    }
    if (res.path == 'pages/flash/replenish/detail') {
        // 补货工单详情页不受限制
        return
    }
    if (res.path == 'pages/flash/replenishpush/detail') {
        // 补货工单详情页不受限制
        return
    }
    if (res.path == 'pages/tb/detail' || res.path == 'pages/tb/out_stock_pickup') {
        // 小时达工单详情页不受限制
        return
    }

    // 校验token
    // const authorization_token = uni.getStorageSync('authorization_token')
    // if (!authorization_token) {
    //     // 如果没有token，跳转到登录页面
    //     uni.redirectTo({
    //         url: '/pages/login/login',
    //     })
    //     return false
    // }
}
