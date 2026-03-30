<template>
    <view class="product-items">
        <view class="product-item-container">
            <view class="product-item">
                <view class="product-image" @tap="goDetail">
                    <image :src="item.picturePd" mode="aspectFill"></image>
                    <text class="tag" v-if="item.rackUnitCode">{{ item.rackUnitCode }}</text>
                </view>
                <view class="product-info" @tap="goDetail">
                    <view class="product-title">
                        <view class="title">{{ item.name }}</view>
                        <image
                            class="play-icon"
                            v-if="item.video"
                            @tap.stop="playVideo(item)"
                            :src="playIcon"
                            mode="scaleToFill"
                        />
                    </view>
                    <template v-if="item.modelNames && isModel">
                        <view class="model-name-comtainer">
                            <view
                                class="model-name"
                                v-for="it in item.modelNames.split(',')"
                                :key="it"
                                >{{ it }}</view
                            >
                        </view>
                    </template>
                    <view class="product-specs-content">
                        <view class="product-specs-content-inner">
                            <view class="product-specs">
                                <text class="spec-label">编码：</text>
                                <text class="spec-value">{{ item.code }}</text>
                            </view>
                            <view class="product-specs" v-if="isModel">
                                <text class="spec-label">类型：</text>
                                <text class="spec-value">{{ typeName }}</text>
                            </view>
                            <view class="product-specs" v-if="item.componentsId == 1">
                                <text class="spec-label">容量：</text>
                                <text class="spec-value">{{ item.batteryCapacity }}</text>
                            </view>
                        </view>
                        <uni-icons
                            v-if="isNormalBattery"
                            :type="isOpen ? 'up' : 'down'"
                            size="24"
                            color="#333"
                            @tap.stop="getInfo(item.id)"
                        ></uni-icons>
                    </view>
                    <template v-if="isNormalBattery && isOpen">
                        <view class="extra-container" v-for="it in extraData" :key="it.id">
                            <view class="extra-header">
                                <view class="product-specs">
                                    <text class="spec-label">排线编码:</text>
                                    <text class="spec-value">{{ it.code }}</text>
                                </view>
                                <view class="product-specs">
                                    <text class="spec-value" @tap="goMinDetail(it)"
                                        >查看适配机型</text
                                    >
                                </view>
                            </view>
                            <view class="product-specs">
                                <text class="spec-label">排线名称:</text>
                                <text class="spec-value">{{ it.name }}</text>
                            </view>
                        </view>
                    </template>

                    <template v-if="item.fpcList && item.fpcList.length">
                        <view
                            class="extra-container"
                            v-for="it in item.fpcList"
                            :key="it.id"
                            @tap="goMinDetail(it)"
                        >
                            <view class="extra-header">
                                <view class="product-specs">
                                    <text class="spec-label">排线编码:</text>
                                    <text class="spec-value">{{ it.code }}</text>
                                </view>
                                <view class="product-specs">
                                    <text class="spec-value">查看适配机型</text>
                                </view>
                            </view>
                            <view class="product-specs">
                                <text class="spec-label">排线名称:</text>
                                <text class="spec-value">{{ it.name }}</text>
                            </view>
                        </view>
                    </template>
                </view>
            </view>
            <view class="product-bottom">
                <PinNumberBox :info="item" :cartQty="Number(item.carQty)" />
            </view>
        </view>
    </view>
</template>

<script lang="ts" setup>
import type { detailInfoItem, extraDataItem } from '@/types/home'
import Apis from '@/services/modules/home'
import { computed, ref } from 'vue'
import { useClassTypeStore } from '@/stores/modules/classType'
import playIcon from '@/static/images/play.png'

const { classtypeList } = useClassTypeStore()
const props = withDefaults(
    defineProps<{
        item: detailInfoItem
        isModel: boolean
    }>(),
    {
        isModel: true,
    },
)

const emits = defineEmits(['play'])
const isOpen = ref(false)
const extraData = ref<extraDataItem[]>()

// 计算属性
const typeName = computed(() => classtypeList.find((i) => i.id === props.item.componentsId)?.nameCn)

const isNormalBattery = computed(() => Number(props.item.modelQty) > 0 && props.isModel)

// 方法
const playVideo = (item: detailInfoItem) => {
    emits('play', item.video)
}

const getInfo = async (id: number) => {
    if (isOpen.value) {
        isOpen.value = false
        return
    }

    const { data } = await Apis.getFpcInfoApi({
        id: id,
        productId: id,
    })
    isOpen.value = true
    extraData.value = data
}

const goDetail = () => {
    if (props.item.modelNames) {
        uni.navigateTo({
            url: `/pages/index/modelDetail?id=${props.item.id}&rackUnitCode=${props.item.rackUnitCode}`,
        })
    }
}

const goMinDetail = (item: extraDataItem) => {
    uni.navigateTo({
        url: `/pages/index/modelDetail?fpcId=${item.id}&id=${props.item.id}&rackUnitCode=${props.item.rackUnitCode}`,
    })
}
</script>

<style lang="scss" scoped>
.product-item-container {
    background-color: #fff;
    border-radius: 8px;
    padding: 20rpx;
    margin-top: 20rpx;
}

.product-item {
    display: flex;
}

.product-image {
    position: relative;
    width: 140rpx;
    height: 140rpx;
    margin-right: 20rpx;
    flex-shrink: 0;
}

.product-image image {
    width: 100%;
    height: 100%;
    border-radius: 4px;
}

.tag {
    position: absolute;
    width: 100%;
    left: 0;
    bottom: 0;
    padding: 2rpx 0;
    background-color: #ffd600;
    font-size: 14px;
    color: #333;
    opacity: 0.84;
    text-align: center;
    font-weight: 600;
}

.play-icon {
    width: 36rpx;
    height: 36rpx;
    margin-left: 12rpx;
    margin-top: 12rpx;
}

.product-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding-bottom: 12rpx;
    border-bottom: 2rpx solid #f0f0f0;
}

.product-title {
    font-size: 14px;
    color: #333;
    line-height: 1.4;
    margin-bottom: 10rpx;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    display: flex;
    word-break: break-all;

    .title {
        flex: 1;
    }
}

.model-name-comtainer {
    display: flex;
    font-size: 24rpx;
    color: #333;
    flex-wrap: wrap;

    .model-name {
        background-color: #f6f6f6;
        padding: 4rpx 12rpx;
        border-radius: 4px;
        margin: 6rpx;
    }
}

.product-specs-content {
    display: flex;
    justify-content: space-between;

    .product-specs-content-inner {
        // display: flex;
        // justify-content: flex-start;
        // flex-wrap: wrap;
        width: 100%;
    }

    .product-specs {
        display: flex;
        font-size: 12px;
        color: #666;
        margin-bottom: 6rpx;

        // &:nth-child(2n + 1) {
        //   width: 60%;
        // }

        // &:nth-child(2n + 2) {
        //   flex: 1;
        // }
    }

    .spec-label {
        color: #999;
    }

    .spec-value {
        line-height: 32rpx;
    }
}

.product-bottom {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    margin-top: auto;
    margin-top: 16rpx;
}

.extra-container {
    font-size: 12px;
    color: #666;
    margin-bottom: 12rpx;

    .extra-header {
        display: flex;
        justify-content: space-between;
    }

    .product-specs {
        margin-bottom: 6rpx;
    }

    .spec-label {
        padding-right: 12rpx;
        color: #999;
    }
}
</style>
