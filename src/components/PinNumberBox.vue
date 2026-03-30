<template>
    <view class="quantity-control">
        <uni-number-box :min="0" :value="quantity" @change.stop="onChange" />
    </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Apis from '@/services/modules/cart'
import type { modelDetailData } from '@/types/home'
import { useCartNum } from '@/hooks/useCartNum'

const { getCartListData } = useCartNum()

const emits = defineEmits(['updateList'])

const props = defineProps<{
    info: modelDetailData
    cartQty: number
    isCart: boolean
}>()

const quantity = ref(Number(props.cartQty))

const onChange = (e: number) => {
    if (e > 0) {
        quantity.value = e
        updateCartData()
    } else {
        if (props.isCart) {
            uni.showModal({
                title: '提示',
                content: '确定要删除吗？',
                showCancel: true,
                success: async ({ confirm, cancel }) => {
                    if (confirm) {
                        quantity.value = 0
                        await updateCartData()
                        emits('updateList')
                    }
                },
            })
        }
    }
}

const updateCartData = async () => {
    let params = {
        productId: props.info.id,
        qty: quantity.value,
    }
    await Apis.updateCartApi(params)
    const num = await getCartListData()
    uni.$emit('updateCartNum', num)
}
</script>

<style lang="scss" scoped>
.quantity-control {
    display: flex;
    align-items: center;
}

.quantity-value {
    margin: 0 30rpx;
    font-size: 14px;
    color: #333333;
    min-width: 40rpx;
    text-align: center;
    width: 52rpx;
}
</style>
