<template>
    <view class="fab-button">
        <uni-badge
            class="uni-badge-left-margin"
            :text="cartNumBer"
            absolute="rightTop"
            :offset="[-4, 4]"
            size="small"
        >
            <uni-icons type="shop" size="30" @tap="goCart"></uni-icons>
        </uni-badge>
    </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useCartNum } from '@/hooks/useCartNum'

const { getCartListData } = useCartNum()

const goCart = () => {
    uni.redirectTo({ url: '/pages/order/order' })
}
const cartNumBer = ref()
onMounted(async () => {
    const num = await getCartListData()

    cartNumBer.value = num

    uni.$on('updateCartNum', (num) => {
        cartNumBer.value = num
    })
})
</script>

<style lang="scss" scoped>
.fab-button {
    position: fixed;
    right: 32rpx;
    bottom: 200rpx;
    width: 102rpx;
    height: 102rpx;
    background-color: #ffda5e;
    box-shadow: 0 8rpx 12rpx -2rpx rgba(0, 0, 0, 0.1);
    border-radius: 56rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 24rpx;
}
</style>
