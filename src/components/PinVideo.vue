<template>
    <uni-popup ref="popup" type="center">
        <view class="video-container">
            <video class="video" :src="srcUrl" />
        </view>
    </uni-popup>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const srcUrl = ref(
    'https://ym2test.yunma99.com/c7d53c55936071c7f95a4c401dcc919bc55d3ff1d9ad2cf47271c5c4e583d887.mp4',
)

const popup = ref<{
    open: (type?: UniHelper.UniPopupType) => void
    close: () => void
}>()

const open = (url: string) => {
    srcUrl.value = encodeURI(url)
    popup.value?.open()
}

defineExpose({
    popup: popup,
    open: open,
})
</script>

<style lang="scss" scoped>
.video-container {
    width: 100vw;
    height: 450rpx;

    .video {
        width: 100%;
        height: 100%;
    }
}
</style>
