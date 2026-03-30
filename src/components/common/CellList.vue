<template>
    <div class="List-box">
        <div
            class="common-list-item-box"
            @click="handleClick(item)"
            v-for="(item, i) in reactiveList"
            :key="i"
        >
            <div class="label-box">
                {{ item[labelKey] }}
                <MultiTagLabel
                    v-if="item[tagsKey]"
                    :items="toSymbolItems(item[tagsKey])"
                ></MultiTagLabel>
            </div>
            <div class="value-box" :style="item.valStl">{{ item[valueKey] }}</div>
            <div class="copy-box">
                <button
                    @click="copy(item[valueKey])"
                    class="copy-btn"
                    v-if="item[labelKey] == '云星空编码'"
                >
                    复制
                </button>
            </div>
            <slot :row="item" name="rightSlot" />
        </div>
    </div>
</template>

<script setup>
import MultiTagLabel from '@/components/tags/MultiTagLabel.vue'

const props = defineProps({
    list: {
        type: Array,
        default: () => [],
    },
    labelKey: {
        type: String,
        default: 'label',
    },
    valueKey: {
        type: String,
        default: 'value',
    },
    tagsKey: {
        type: String,
        default: 'tags',
    },
})
const toSymbolItems = (symbols) => {
    return symbols.map((symbol) => ({ symbol }))
}
import { ref, watch } from 'vue'

const reactiveList = ref([...props.list]),
    emit = defineEmits(['handleClick'])

watch(
    () => props.list?.length ?? -1, // 监听长度变化
    () => {
        reactiveList.value = Array.isArray(props.list) ? [...props.list] : []
    },
    { deep: true, immediate: true },
)

const handleClick = (item) => {
    emit('handleClick', item)
}

const copy = (item) => {
    if (!item) {
        uni.showToast({
            title: '云星空编码不存在',
            icon: 'none',
        })
        return
    }

    const text = item

    uni.setClipboardData({
        data: text,
        success: () => {
            uni.showToast({
                title: '云星空编码复制成功',
                icon: 'success',
            })
        },
        fail: (err) => {
            console.error('复制失败:', err)
            uni.showToast({
                title: '复制失败',
                icon: 'none',
            })
        },
    })
}
</script>

<style lang="scss" scoped>
@use '@/styles/cell.scss';

.List-box {
}

.copy-btn {
    flex-shrink: 0;
    padding: 1px 12px;
    font-size: 10px;
    background-color: #fdfdfd;
    color: #060606;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.3s;
    border: 1px solid #000000;
}

.copy-btn:hover {
    background-color: #40a9ff;
}

.copy-btn:active {
    background-color: #096dd9;
}

.copy-box {
    margin-left: 3px;
}
</style>
