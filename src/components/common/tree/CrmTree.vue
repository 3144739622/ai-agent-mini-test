<template xlang="wxml">
    <view class="tki-tree">
        <view class="tki-tree-cnt">
            <view class="tki-tree-bar">
                <view class="tki-tree-bar-cancel" hover-class="hover-c" @tap="cancel">取消</view>
                <view class="tki-tree-bar-title txt-overflow-ellipsis">{{ title }}</view>
                <view class="tki-tree-bar-confirm" hover-class="hover-c" @tap="confirm">确定</view>
            </view>
            <view class="tki-tree-view">
                <slot />
                <scroll-view class="tree_scroll" :scroll-y="true">
                    <view v-for="(item, index) in list" :key="item.id">
                        <view
                            :class="{ tree_row: true, leaf: item.leaf }"
                            :style="{ 'padding-left': item.row * 30 + 'rpx' }"
                        >
                            <view @click="nodeClick(item, index)">
                                <uni-icons
                                    type="down"
                                    size="14"
                                    v-if="!item.leaf && item.expand"
                                ></uni-icons>
                                <uni-icons
                                    type="right"
                                    size="14"
                                    v-if="!item.leaf && !item.expand"
                                ></uni-icons>
                                <text class="row_item_label">{{ item.name }}</text>
                            </view>
                            <checkbox-group>
                                <label style="padding-right: 10rpx">
                                    <checkbox
                                        value="cb"
                                        :checked="item.checked"
                                        @click="checkChange(item, index, item.checked)"
                                    />
                                </label>
                            </checkbox-group>
                        </view>
                    </view>
                </scroll-view>
            </view>
        </view>
    </view>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import type { Ref } from 'vue'

import {
    type TreeData,
    type TreeNode,
    dataToNodeData,
    listToTree,
} from '@/components/common/tree/CrmTree.ts'

const props = defineProps({
    range: {
        type: Array<TreeData>,
        default: function () {
            return []
        },
    },
    data: {
        type: Number,
        default: function () {
            return null
        },
    },
    title: {
        type: String,
        default: '',
    },
})

const current: Ref<TreeNode | null> = ref(null)
const currentId: Ref<number> = ref(props.data)
const base: Ref<Array<TreeNode>> = ref([])
const list: Ref<Array<TreeNode>> = ref([])
const loading = ref(false)

const emits = defineEmits(['cancel', 'confirm', 'treeItemTap', 'checkedList'])

const nodeClick = async (item: TreeNode, index: number) => {
    if (loading.value) {
        return
    }
    try {
        loading.value = true
        const row = item.row
        if (item.expand) {
            // 已经展开，删除子节点数据
            //list.value.splice(index + 1, item.childrenSize)
            const children = list.value.filter((node) => node.parentId === item.id)
            children.forEach((child) => {
                const childIndex = list.value.findIndex((node) => node.id === child.id)
                list.value.splice(childIndex, 1)
            })
        } else {
            //未展开，添加节点数据
            const children: Array<TreeNode> = base.value.filter((temp) => temp.parentId == item.id)
            list.value[index].leaf = children.length == 0
            list.value[index].childrenSize = children.length
            if (children.length > 0) {
                children.forEach((child: TreeNode) => {
                    child.row = row + 1
                    if (currentId.value) {
                        child.checked = currentId.value === child.id
                        child.leaf = isLeaf(child.id)
                    }
                })
                list.value.splice(index + 1, 0, ...children)
            }
        }
        list.value[index].expand = !item.expand
    } finally {
        loading.value = false
    }
}

const isLeaf = (id: number) => {
    return base.value.filter((item) => item.parentId === id).length == 0
}

const checkChange = (item: TreeNode, index: number, checked: boolean) => {
    list.value[index].checked = !checked
    currentId.value = list.value[index].checked ? item.id : -1
    current.value = list.value[index].checked ? item : null
    list.value.forEach((node, nodeIndex) => {
        if (nodeIndex !== index) {
            node.checked = false
        }
    })
}

const init = (arrays: TreeData[]) => {
    list.value = []
    if (arrays && arrays.length > 0) {
        const temp: Array<TreeNode> = dataToNodeData(arrays)
        base.value = temp
        let current = temp.filter((item) => item.parentId == null || item.parentId == 0)
        if (current.length == 0) {
            current = getDefaultParent(temp)
        }
        let hasParentChecked = false
        current.forEach((item) => {
            item.leaf = false
            item.expand = false
            item.checked = false
            item.row = 0
            item.leaf = isLeaf(item.id)
            if (currentId.value) {
                item.checked = currentId.value === item.id
                if (item.checked) {
                    hasParentChecked = true
                }
            }
        })
        list.value = current
        if (currentId.value && !hasParentChecked) {
            /* 有初始值 */
            getParent()
        }
    }
}

const getDefaultParent = (temp: Array<TreeNode>): Array<TreeNode> => {
    const ids = temp.map((item: TreeNode, index: number) => item.id)
    const parentIds = temp.map((item: TreeNode, index: number) => item.parentId)
    const childIds = ids.filter((item) => !parentIds.includes(item))
    const defaultParents: Array<TreeNode> = []
    console.log('childIds', childIds)
    temp.forEach((item: TreeNode, index: number) => {
        if (childIds.indexOf(item.id) == -1) {
            defaultParents.push(item)
        }
    })
    return defaultParents
}

const getParent = () => {
    let parentId = base.value.filter((item) => item.id === currentId.value)[0].parentId
    let array: Array<TreeNode> = []
    const ids = base.value.map((item: TreeNode, index: number) => item.id)
    console.log('parentIds', parentId, ids)
    if (ids.indexOf(parentId) == -1) {
        /* 无顶层结构 */
        console.log('无顶层结构')
        array = getDefaultParent(base.value)
    } else {
        const maxLength = base.value.length * base.value.length
        let currentIndex = 0
        while (parentId !== 0 && currentIndex <= maxLength) {
            base.value.forEach((item) => {
                console.log('parentId', parentId, item.id)
                if (item.id === parentId) {
                    array.push(item)
                    parentId = item.parentId
                }
                currentIndex++
            })
        }
    }

    array.reverse()
    array.forEach((node) => {
        const index = list.value.findIndex((item) => item.id === node.id)
        nodeClick(list.value[index], index)
    })
}

const confirm = () => {
    emits('confirm', current.value ? { id: current.value?.id, name: current.value?.name } : null)
}
const cancel = () => {
    emits('cancel')
}

watch(
    () => props.range,
    (value, oldValue, onCleanup) => {
        init(value)
    },
)
watch(
    () => props.data,
    (value, oldValue, onCleanup) => {
        currentId.value = value
    },
)

onMounted(() => {
    init(props.range)
})
</script>

<style scoped>
.tree_row {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    width: 100%;
    margin-bottom: 10rpx;
    font-size: 26rpx;
}

.tki-tree {
    height: 100%;
}

.tki-tree-bar {
    background-color: #fff;
    height: 72rpx;
    padding-left: 20rpx;
    padding-right: 20rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-sizing: border-box;
    border-bottom-width: 1rpx !important;
    border-bottom-style: solid;
    border-bottom-color: #f5f5f5;
    font-size: 32rpx;
    color: #757575;
    line-height: 1;
}

.tki-tree-bar-cancel,
.tki-tree-bar-confirm {
    flex-shrink: 0;
    font-size: 28rpx;
}

.tki-tree-bar-title {
    padding: 0 10rpx;
    color: #000;
    font-weight: bold;
}

.tki-tree-bar-confirm {
    color: #007aff;
}

.tki-tree-view {
    background-color: #fff;
    padding: 20rpx 10rpx 20rpx 20rpx;
}

.tree_scroll {
    height: 60vh;
    overflow: hidden;
    padding-bottom: 80rpx;
}
</style>
