<template>
    <!-- 底部导航 -->
    <view class="tab-bar" v-if="tabItems.length">
        <view class="main-tab-bar">
            <view
                v-for="(item, index) in tabItems"
                :key="index"
                class="tab-item"
                :class="{ active: item.active }"
                @tap="() => routeTo(item.path)"
            >
                <!-- , 'order-tab': index === 1 
        // <template v-if="index === 1">
        //   <view class="order-icon-wrapper">
        //     <uni-icons
        //       :type="item.icon"
        //       size="24"
        //       :color="item.active ? '#4080FF' : '#999'"
        //     ></uni-icons>
        //   </view>
        // </template>
         v-else
         -->
                <template>
                    <img
                        class="icon-box"
                        :src="imgs[item.active ? item.activeIcon : item.icon]"
                        alt=""
                        srcset=""
                    />
                    <!-- <uni-icons
            :type="item.icon"
            size="24"
            :color="item.active ? '#4080FF' : '#999'"
          ></uni-icons> -->
                </template>
                <text class="tab-text">{{ item.text }}</text>
            </view>
        </view>
    </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { computed } from 'vue'
import { imgs } from '@/utils/imgUrl'

interface TabItem {
    icon: string
    activeIcon: string
    text: string
    active: boolean
    path: string
}

// interface MenuItem {
//   name: string
//   path: string
// }

const permissions = computed(() => [])

const arr = [
    {
        icon: 'crm_mini_11',
        activeIcon: 'crm_mini_10',
        text: '工作台',
        path: '/pages/index/index',
        active: true,
        permission: 'crm.index.index',
    },
    {
        icon: 'crm_mini_13',
        activeIcon: 'crm_mini_12',
        text: '应用',
        path: '/pages/index/application',
        active: false,
        permission: 'crm.index.application',
    },
    {
        icon: 'crm_mini_15',
        activeIcon: 'crm_mini_14',
        text: '我的',
        path: '/pages/mine/mine',
        active: false,
        permission: 'crm.mine.mine',
    },
]
const tabItems = ref<TabItem[]>([
    ...arr.filter((item) => permissions.value.includes(item.permission)),
])
console.log('permissions', permissions.value)
console.log('tabItems', tabItems.value)

onLoad(() => {
    const pages = getCurrentPages()
    const currentPage = pages[pages.length - 1]
    const path = `/${currentPage.route}`
    console.log('currentPage', path)

    tabItems.value.forEach((item) => {
        item.active = item.path === path
    })
})

const init = () => {
    tabItems.value = [...arr.filter((item) => permissions.value.includes(item.permission))]
}

defineExpose({ init })

const routeTo = (path: string) => {
    console.log('routeTo', path)

    uni.redirectTo({ url: path })
}
</script>

<style>
/* .tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 160rpx;
  background: transparent;
  background: #fff;
} */
.main-tab-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100vw;
    padding-top: 32rpx;
    background: #fff;
    display: flex;
    justify-content: space-around;
    align-items: center;
    /* box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05); */
    border-top: 2rpx solid #f2f2f2;
    padding-bottom: 20rpx;
    padding-bottom: constant(safe-area-inset-bottom);
    padding-bottom: env(safe-area-inset-bottom);
}

.tab-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    z-index: 1;
}

.icon-box {
    width: 42rpx;
    height: 42rpx;
}

.order-tab {
    margin-top: -40rpx;
}

.order-tab::before {
    content: '';
    position: absolute;
    top: -30rpx;
    left: 50%;
    transform: translateX(-50%);
    width: 120rpx;
    height: 60rpx;
    background: #fff;
    box-shadow: 0 -4rpx 10rpx rgba(0, 0, 0, 0.1);
    border-radius: 60rpx 60rpx 0 0;
    z-index: 0;
}

.order-icon-wrapper {
    width: 90rpx;
    height: 90rpx;
    background: #fff;
    border-radius: 45rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 4rpx;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.tab-text {
    font-size: 12px;
    color: #666;
    margin-top: 6rpx;
}

.tab-item.active .tab-text {
    color: #000;
}
</style>
