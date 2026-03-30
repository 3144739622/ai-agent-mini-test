<template>
    <view class="container">
        <image class="u-cell-icon" :src="imgUrl" mode="widthFix" />
        <text>{{ text }}</text>
    </view>
</template>

<script setup lang="ts">
withDefaults(
    defineProps<{
        imgUrl: string
        text: string
    }>(),
    {
        text: '暂无数据',
    },
)
</script>

<style lang="scss" scoped>
.container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: rgb(192, 196, 204);
    font-size: 26rpx;
    flex: 1;
    height: 100%;

    .u-cell-icon {
        width: 60%;
        height: 80rpx;
    }
}
</style>
