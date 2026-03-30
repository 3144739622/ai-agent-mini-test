<template>
    <uni-popup
        ref="popup"
        type="bottom"
        background-color="#fff"
        borderRadius="16rpx"
        :mask-click="true"
        @touchmove.stop.prevent="stopTouchMove"
        @change="change"
    >
        <view class="popup-content">
            <CrmTree
                :range="deptList"
                :tree="false"
                :data="deptId"
                @confirm="confirm"
                @cancel="close"
                :title="title"
                ref="crmTree"
                id-key="id"
                name-key="name"
                all-key="id"
                title-color="#000"
                confirm-color="#03A9F4"
                tag-style="color: #fff;backGround: #03A9F4;padding: 2rpx 8rpx;border-radius: 6rpx;margin-left: 10rpx;flex-shrink: 0;"
            />
        </view>
    </uni-popup>
</template>

<script setup lang="ts">
import { type Ref, ref } from 'vue'
import CrmTree from '@/components/common/tree/CrmTree.vue'

import DeptService, { type DeptSimpleRespVO } from '@/service/dept/index.ts'

const field = ref('')
const title = ref('')
const deptId: Ref<number | null> = ref(null)
const deptList: Ref<Array<DeptSimpleRespVO>> = ref([])

const popup = ref<{
    open: (type?: UniHelper.UniPopupType) => void
    close: () => void
}>()

const emits = defineEmits(['close', 'change'])

const open = async (id: any, titleName: string, fieldName: string) => {
    const { code, data } = await DeptService.deptSimpleList()
    if (data.length == 1) {
        // 只有一个部门，那么可能是没有部门数据权限，或者数据是本部门，则直接设置上级部门ID=0
        data[0].parentId = 0
    }
    deptList.value = data
    if (id) {
        deptId.value = id
    }
    field.value = fieldName
    title.value = titleName
    popup.value?.open()
}

const confirm = (data: any) => {
    emits('change', { ...data, field: field.value })
    close()
}

const close = () => {
    emits('close')
    popup.value?.close()
}

const change = (e: any) => {
    if (!e.show) {
        emits('close')
    }
}

const stopTouchMove = () => {
    return false
}

defineExpose({ open, close })
</script>

<style scoped lang="scss">
.popup-content {
    padding: 30rpx;
    width: 100%;
    height: 60vh;

    .text-box {
        display: flex;
        justify-content: center;
        align-items: center;
        margin: 15rpx 0;
    }
}
</style>
