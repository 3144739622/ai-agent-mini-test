<template>
    <view class="container">
        <!-- 扫码界面 -->
        <view v-if="scanning" class="scanner-view">
            <!-- 摄像头预览区域 -->
            <camera
                v-if="isH5 || isApp"
                class="camera"
                device-position="back"
                @error="cameraError"
            />

            <!-- 小程序扫码提示 -->
            <view v-if="isMP" class="mp-scan-tip">
                <text class="tip-text">轻触屏幕重新扫码</text>
            </view>

            <!-- 扫码结果浮层 -->
            <scroll-view class="result-list" scroll-y>
                <view v-for="(item, index) in scanResults" :key="index" class="result-item">
                    <text class="product">{{ item.content }}</text>
                    <text class="time">{{ item.time }}</text>
                </view>
            </scroll-view>

            <!-- 控制按钮 -->
            <view class="control-bar">
                <view class="btn close-btn" @click="stopScan">关闭扫码</view>
                <view class="btn rescan-btn" @click="restartScan">重新开始</view>
            </view>
        </view>

        <!-- 启动扫码按钮 -->
        <view v-else class="start-scan">
            <view class="scan-btn" @click="startScan">开始连续扫码</view>
        </view>
    </view>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

// 平台判断
const isH5 = ref(process.env.VUE_APP_PLATFORM === 'h5')
const isApp = ref(process.env.VUE_APP_PLATFORM === 'app-plus')
const isMP = ref(uni.getSystemInfoSync().uniPlatform === 'mp-weixin')

const scanning = ref(false)
const scanResults = ref([])
let scanner = null

// 时间格式化
const formatTime = () => {
    const now = new Date()
    return `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`
}

// 开始扫码
const startScan = async () => {
    scanning.value = true

    if (isH5.value || isApp.value) {
        // H5/APP 使用摄像头API
        initNativeScan()
    } else if (isMP.value) {
        // 小程序端循环扫码
        loopMPScan()
    }
}

// 原生端扫码初始化
const initNativeScan = async () => {
    if (typeof window === 'undefined') return

    // 引入H5扫码库
    const { BrowserQRCodeReader } = await import('@zxing/library')
    scanner = new BrowserQRCodeReader()

    try {
        const videoInputs = await scanner.listVideoInputDevices()
        await scanner.decodeFromVideoDevice(videoInputs[0].deviceId, 'video', (result) => {
            if (result) {
                handleScanResult(result.getText())
            }
        })
    } catch (error) {
        uni.showToast({ title: '摄像头初始化失败', icon: 'none' })
        stopScan()
    }
}

// 小程序端循环扫码
const loopMPScan = async () => {
    try {
        const res = await uni.scanCode({
            onlyFromCamera: true,
            scanType: ['qrCode'],
        })

        if (res.result) {
            handleScanResult(res.result)
            loopMPScan() // 递归调用保持连续扫码
        }
    } catch (error) {
        if (error.errMsg !== 'scanCode:fail cancel') {
            uni.showToast({ title: '扫码失败', icon: 'none' })
        }
        stopScan()
    }
}

// 处理扫码结果
const handleScanResult = (content) => {
    if (isDuplicate(content)) return

    scanResults.value.unshift({
        content,
        time: formatTime(),
    })

    // 触觉反馈
    vibrate()
}

// 重复检测
const isDuplicate = (content) => {
    return scanResults.value.some((item) => item.content === content)
}

// 停止扫码
const stopScan = () => {
    scanning.value = false
    if (scanner) {
        scanner.reset()
        scanner = null
    }
}

// 重新开始
const restartScan = () => {
    stopScan()
    startScan()
}

// 触觉反馈
const vibrate = () => {
    if (uni.canIUse('vibrateShort')) {
        uni.vibrateShort()
    }
}

// 摄像头错误处理
const cameraError = (error) => {
    console.error('Camera error:', error)
    uni.showToast({ title: '摄像头不可用', icon: 'none' })
    stopScan()
}

// 组件卸载时清理
onUnmounted(() => {
    stopScan()
})
</script>

<style lang="scss" scoped>
.container {
    height: 100vh;
    background: #000;
}

.scanner-view {
    position: relative;
    height: 100%;

    .camera {
        width: 100%;
        height: 70vh;
    }

    .mp-scan-tip {
        position: absolute;
        top: 20%;
        width: 100%;
        text-align: center;

        .tip-text {
            color: #fff;
            font-size: 32rpx;
            text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.5);
        }
    }

    .result-list {
        position: absolute;
        bottom: 120rpx;
        left: 0;
        right: 0;
        max-height: 25vh;
        background: rgba(0, 0, 0, 0.7);
        padding: 20rpx;

        .result-item {
            padding: 16rpx;
            border-bottom: 1rpx solid #333;
            color: #fff;

            .product {
                font-size: 28rpx;
            }

            .time {
                float: right;
                color: #999;
                font-size: 24rpx;
            }
        }
    }

    .control-bar {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        display: flex;
        padding: 20rpx;
        background: rgba(0, 0, 0, 0.8);

        .btn {
            flex: 1;
            text-align: center;
            color: #fff;
            padding: 20rpx;
            margin: 0 10rpx;
            border-radius: 8rpx;

            &.close-btn {
                background: #ff4444;
            }

            &.rescan-btn {
                background: #007aff;
            }
        }
    }
}

.start-scan {
    display: flex;
    height: 100%;
    align-items: center;
    justify-content: center;

    .scan-btn {
        background: #007aff;
        color: #fff;
        padding: 30rpx 60rpx;
        border-radius: 50rpx;
        font-size: 36rpx;
    }
}
</style>
