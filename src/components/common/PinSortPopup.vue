<template>
    <uni-transition ref="ani" custom-class="transition" mode-class="fade" :show="show">
        <view @click.stop="closeModelVal" class="StoreListSortPopup-box">
            <view
                @click.stop="() => {}"
                class="StoreListSortPopup-content-box common-select-tag-box"
            >
                <view
                    @click="handleClickType(item, data, 'orderByFiled')"
                    v-for="item in data"
                    :key="item.value"
                    :class="{ active: item.active }"
                    class="common-select-tag"
                >
                    <img v-if="item.active" :src="imgs.crm_mini_48" class="active-icon" />
                    {{ item.label }}
                </view>
            </view>
        </view>
    </uni-transition>
</template>

<script lang="ts" setup name="StoreListSortPopup">
import { ref, watch } from 'vue'
import { enumDataImpl } from '@/utils/enum'
import type { DictItem } from '@/types/dict'
import { imgs } from '@/utils/imgUrl'

// 定义 v-model:show 属性
const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false,
    },
    data: {
        type: Array as any,
        default: () => [],
    },
})

const emit = defineEmits(['update:modelValue', 'select'])
const show = ref(false),
    list = ref(enumDataImpl.orderByFiledList as DictItem[]) // 已开通账号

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

const closeModelVal = () => {
    emit('update:modelValue', false)
}

const handleClickType = (item: DictItem, list: DictItem[], key: string) => {
    list.forEach((type) => {
        if (type.value == item.value) {
            type.active = !type.active
            if (type.active) {
                emit('select', item) // 触发 select 事件，传递选中的项
            } else {
                emit('select', '') // 触发 select 事件，传递选中的项
            }
        } else {
            type.active = false
        }
    })
}
</script>

<style lang="scss" scoped>
@use '@/styles/tagbox.scss';

.StoreListSortPopup-box {
    position: absolute;
    z-index: 9999;
    top: 100%;
    left: 0;
    width: 100%;
    height: calc(100vh - 110rpx);
    background-color: rgba(0, 0, 0, 0.5);
    .StoreListSortPopup-content-box {
        background: #ffffff;
        border-radius: 0rpx 0rpx 16rpx 16rpx;
        padding: 40rpx 50rpx 36rpx 50rpx;
        justify-content: flex-start;
        .active-icon {
            width: 32rpx;
            height: 24rpx;
            margin-right: 4rpx;
        }
    }
}
</style>
