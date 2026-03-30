<template>
    <CityPicker
        :column="3"
        :addressList="addressList"
        :default-value="props.modelValue"
        :mask-close-able="maskCloseAble"
        @confirm="confirm"
        @cancel="cancel"
        :visible="visible"
        mandatory
    />
</template>

<script lang="ts" setup name="PinAreaTreeSelect">
import { ref } from 'vue'
import { onMounted } from 'vue'
import CityPicker from '@/components/cityPicker/components/cityPicker/cityPicker.vue'
import AreaTreeService from '@/service/system/AreaTree.ts'

const props = defineProps<{ modelValue: string | Array<string> }>()

const emits = defineEmits(['update:modelValue', 'confirm'])

const visible = ref(false)
const maskCloseAble = ref(true)
const addressList = ref([])

const open = () => {
    visible.value = true
}
const cancel = () => {
    visible.value = false
}
const confirm = (val: any) => {
    emits('update:modelValue', val.code || val)
    emits('confirm', val)
    visible.value = false
}
const getAreaTree = async () => {
    try {
        const { data } = await AreaTreeService.getAreaTree()
        addressList.value = data
    } catch (error) {
        console.log(error)
    }
}

onMounted(() => {
    getAreaTree()
})
defineExpose({ open, cancel, confirm })
</script>
