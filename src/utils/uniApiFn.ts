// 放大图片
export const commonPreviewImage = (urls: Array<string>, current = '') => {
    uni.previewImage({
        current,
        urls,
    })
}
