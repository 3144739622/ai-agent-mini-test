export function diffTime(startTime: number, endTime: number): string {
    if (startTime > endTime) {
        return '1分钟'
    }
    const argsLen = arguments.length
    let val: number

    if (argsLen === 2) {
        val = (endTime - startTime) / 1000
    } else {
        val = startTime / 1000
    }

    // 秒向上取整
    // let b = Math.floor(val) % 60;
    // val = val + (b ? 60 : 0);

    const d = Math.floor(val / 86400)
    val = val % 86400
    const h = Math.floor(val / 3600)
    val = val % 3600
    const m = Math.floor(val / 60)
    // let mm = Math.floor(val / 60);

    let str = ''
    if (d !== 0) {
        str += d + '天'
    }
    if (h !== 0) {
        str += h + '时'
    }
    if (m !== 0) {
        str += m + '分'
    }
    // if (mm !== 0) {
    //   str += mm + '秒'
    // }
    if (d === 0 && h === 0 && Math.floor(m) === 0) {
        str += '1分'
    }
    return str
}

export function diffTimeDay(startTime: number, endTime: number): [number, number, number] {
    if (!startTime || !endTime) {
        return [0, 0, 0]
    }
    if (startTime > endTime) {
        return [0, 0, 1]
    }
    const argsLen = arguments.length
    let val: number

    if (argsLen === 2) {
        val = (endTime - startTime) / 1000
    } else {
        val = startTime / 1000
    }

    // 秒向上取整
    // let b = Math.floor(val) % 60;
    // val = val + (b ? 60 : 0);

    const d = Math.floor(val / 86400)
    val = val % 86400
    const h = Math.floor(val / 3600)
    val = val % 3600
    const m = Math.floor(val / 60)

    return [d, h, m]
}

export function diffTimeV2(startTime: number, endTime: number): string {
    if (startTime > endTime) {
        return '1分钟'
    }
    const argsLen = arguments.length
    let val: number

    if (argsLen === 2) {
        val = (endTime - startTime) / 1000
    } else {
        val = startTime / 1000
    }

    // 秒向上取整
    // let b = Math.floor(val) % 60;
    // val = val + (b ? 60 : 0);

    const d = Math.floor(val / 86400)
    val = val % 86400
    const h = Math.floor(val / 3600)
    val = val % 3600
    const m = Math.floor(val / 60)
    // let mm = Math.floor(val / 60);

    let str = ''
    if (d !== 0) {
        str += d + '天'
    }
    if (h !== 0) {
        str += h + '小时'
    }
    if (m !== 0) {
        str += m + '分钟'
    }
    // if (mm !== 0) {
    //   str += mm + '秒'
    // }
    if (d === 0 && h === 0 && Math.floor(m) === 0) {
        str += '1分钟'
    }
    return str
}
