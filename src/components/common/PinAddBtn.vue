<template>
    <img @click="navigateToUrl" :src="imgs.crm_mini_7" class="common-add-btn-box" />
</template>

<script lang="ts" setup name="PinAddBtn">
import { imgs } from '@/utils/imgUrl'

const props = defineProps<{
    url: string
}>()

const navigateToUrl = () => {
    uni.navigateTo({ url: props.url })
}
</script>

<style lang="scss">
@use '@/styles/btn.scss';
</style>
