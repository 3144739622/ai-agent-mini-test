<template>
    <view class="loading-txt">
        {{ finished ? '--- 没有更多数据了 ---' : '正在加载...' }}
    </view>
</template>

<script setup lang="ts">
defineProps<{
    finished: boolean
}>()
</script>

<style lang="scss" scoped>
.loading-txt {
    font-size: 12px;
    text-align: center;
    padding: 24rpx 0;
    color: #aaa;
}
</style>
