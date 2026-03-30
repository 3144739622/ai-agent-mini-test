<template>
    <uni-transition ref="ani" custom-class="transition" mode-class="fade" :show="show">
        <view class="edit-select-info-box">
            <view
                @click="handleClick(item)"
                v-for="item in list"
                :key="item.id"
                class="edit-select-info-item"
                >{{ item.name }}</view
            >
        </view>
    </uni-transition>
</template>

<script lang="ts" setup name="PinPopupCard">
import { ref, watch } from 'vue'

interface PinPopupCardList {
    id: number
    name: string
}

// 定义 v-model:show 属性
const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false,
    },
    list: {
        type: Array<PinPopupCardList>,
        default: () => [],
    },
})

const emit = defineEmits(['update:modelValue', 'select'])
const show = ref(false)

// 同步外部 v-model:show 和内部状态
watch(
    () => props.modelValue,
    (newVal) => {
        show.value = newVal
    },
)

watch(show, (newVal) => {
    if (newVal !== props.modelValue) {
        emit('update:modelValue', newVal)
    }
})

const handleClick = (item: PinPopupCardList) => {
    console.log('当前选中的项：' + item.id)
    emit('select', item) // 触发 select 事件，传递选中的项
}
</script>

<style lang="scss" scoped>
.edit-select-info-box {
    min-width: 288rpx;
    background: #f7f8f9;
    border-radius: 8rpx;
    border: 2rpx solid #f0f0f0;
    padding: 0 24rpx 0 16rpx;
    text-align: center;
    white-space: nowrap;

    .edit-select-info-item {
        height: 108rpx;
        line-height: 108rpx;
        border-bottom: 2rpx solid rgba(151, 151, 151, 0.13);
        text-align: left;
        padding-left: 8rpx;
        &:last-child {
            border-bottom: none;
        }
    }
}
</style>
