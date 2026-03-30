<template>
    <div class="CellListImg-content common-list-item-box">
        <div class="label-box">{{ title }}</div>
        <div v-if="list && list.length">
            <img
                v-for="(item, i) in list"
                :key="i"
                :src="item"
                @click="commonPreviewImage(list, item)"
                class="CellListImg-content-img-box"
            />
        </div>
    </div>
</template>

<script lang="ts" setup name="CellListImg">
import { commonPreviewImage } from '@/utils/uniApiFn'
import { computed } from 'vue'

interface ImgItem {
    img: string
}

const props = defineProps({
    imgList: {
        type: Array<ImgItem | String>,
        default: () => [],
    },
    title: {
        type: String,
        default: '',
    },
})

const list = computed(() => {
    return props.imgList
        .map((item) => {
            if (typeof item === 'string') {
                return item
            } else if ('img' in item) {
                return item.img
            }
        })
        .filter((item): item is string => item !== undefined)
})
</script>

<style lang="scss" scoped>
@use '@/styles/cell.scss';

.CellListImg-content {
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    .CellListImg-content-img-box {
        width: 100rpx;
        height: 100rpx;
        margin: 20rpx 0;
        margin-right: 40rpx;
    }
}
</style>
