<template>
    <view class="menu-container">
        <view v-if="hasPer('crm.customer.customerManagement')" class="commonFn-box">
            <view class="content-item-box-title-box">客户管理</view>
            <view class="flexLayout">
                <view
                    v-for="item in customerMenus"
                    :key="item.text"
                    @click="navigateTo(item)"
                    class="card-box flexLayoutColumn"
                >
                    <img :src="imgs[item.icon]" class="commonFn-box-img-box" />
                    <view class="commonFn-box-text-box">{{ item.text }}</view>
                </view>
            </view>
        </view>
        <view v-if="hasPer('crm.online.store')" class="commonFn-box">
            <view class="content-item-box-title-box">闪购店铺</view>
            <view class="flexLayout">
                <view
                    v-for="item in onlineStoreMenus"
                    :key="item.text"
                    @click="navigateTo(item)"
                    class="card-box flexLayoutColumn"
                >
                    <img :src="imgs[item.icon]" class="commonFn-box-img-box" />
                    <view class="commonFn-box-text-box">{{ item.text }}</view>
                </view>
            </view>
        </view>
        <view v-if="hasPer('crm.flash')" class="commonFn-box">
            <view class="content-item-box-title-box">闪购业务</view>
            <view class="flexLayout">
                <view
                    v-for="item in flashMenus"
                    :key="item.text"
                    @click="navigateTo(item)"
                    class="card-box flexLayoutColumn"
                >
                    <img :src="imgs[item.icon]" class="commonFn-box-img-box" />
                    <view class="commonFn-box-text-box">{{ item.text }}</view>
                </view>
            </view>
        </view>
        <view v-if="hasPer('crm.data.dataReporting')" class="commonFn-box">
            <view class="content-item-box-title-box">数据上报</view>
            <view class="flexLayout">
                <view
                    v-for="item in dataReportingMenus"
                    :key="item.text"
                    @click="navigateTo(item)"
                    class="card-box flexLayoutColumn"
                >
                    <img :src="imgs[item.icon]" class="commonFn-box-img-box" />
                    <view class="commonFn-box-text-box">{{ item.text }}</view>
                </view>
            </view>
        </view>
        <view v-if="hasPer('crm.goods.freightInquiry')" class="commonFn-box">
            <view class="content-item-box-title-box">货物查询</view>
            <view class="flexLayout">
                <view
                    v-for="item in freightInquiryMenus"
                    :key="item.text"
                    @click="navigateTo(item)"
                    class="card-box flexLayoutColumn"
                >
                    <img :src="imgs[item.icon]" class="commonFn-box-img-box" />
                    <view class="commonFn-box-text-box">{{ item.text }}</view>
                </view>
            </view>
        </view>
        <PinCustomTabbar />
    </view>
</template>

<script lang="ts" setup name="application">
import { computed, ref, type Ref } from 'vue'
import { useMenuStore } from '@/stores/modules/menu'
import PinCustomTabbar from '@/components/PinCustomTabbar.vue'
import type { MenuItem } from './utils/indexEnumTypes'
import { enumList } from './utils/enum'
import { imgs } from '@/utils/imgUrl'

const menuStore = useMenuStore()
const permissions = computed(() => menuStore.permissions)
const hasPer = (name: string) => permissions.value.includes(name)

// 客户管理菜单列表集合
const customerMenusPermissions = [
    'crm.customer.customerList',
    'crm.customer.customerContactList',
    'crm.store.storeList',
    'crm.businessOpportunity.businessOpportunityList',
    'crm.visiting.visitingList',
    'crm.contract',
    'crm.customer.customerHighSeasList',
    'crm.business.businessList',
]
const customerMenus: Ref = ref<MenuItem[]>(
    enumList.filter(
        (item: MenuItem) =>
            item.permission &&
            customerMenusPermissions.includes(item.permission) &&
            hasPer(item.permission),
    ),
)

const onlineStoreMenusPermissions = [
    'crm.online.store.t_mall_hourly_delivery',
    'crm.online.store.tao_xian_da',
    'crm.online.store.k_wai',
    'crm.online.store.meituan',
    'crm.online.store.elm',
    'crm.online.store.jd_home',
    'crm.online.store.tiktok_hour',
    'crm.online.store.tiktok_visitor',
]
const onlineStoreMenus: Ref = ref<MenuItem[]>(
    enumList.filter(
        (item: MenuItem) =>
            item.permission &&
            onlineStoreMenusPermissions.includes(item.permission) &&
            hasPer(item.permission),
    ),
)

const flashMenusPermissions = ['crm.flash.distribution', 'crm.flash.haibo', 'crm.store.order.buhuo']
const flashMenus: Ref = ref<MenuItem[]>(
    enumList.filter(
        (item: MenuItem) =>
            item.permission &&
            flashMenusPermissions.includes(item.permission) &&
            hasPer(item.permission),
    ),
)

// 数据上报菜单列表集合
const dataReportingMenusPermissions = [
    'crm.store.onlineStore',
    'crm.shop.shopOrder',
    'crm.order.ReplenishmentOrder',
]
const dataReportingMenus: Ref = ref<MenuItem[]>(
    enumList.filter(
        (item: MenuItem) =>
            item.permission &&
            dataReportingMenusPermissions.includes(item.permission) &&
            hasPer(item.permission),
    ),
)

// 数据上报菜单列表集合
const dfreightInquiryMenusPermissions = ['crm.originContext', 'crm.sendRecords']
const freightInquiryMenus: Ref = ref<MenuItem[]>(
    enumList.filter(
        (item: MenuItem) =>
            item.permission &&
            dfreightInquiryMenusPermissions.includes(item.permission) &&
            hasPer(item.permission),
    ),
)

const navigateTo = (item: MenuItem) => {
    uni.navigateTo({ url: item.path || '' })
}
</script>

<style lang="scss" scoped>
.menu-container {
    display: flex;
    flex-direction: column;
    padding: 20rpx;
    height: 100vh;
    width: 100vw;
    overflow: hidden;
    overflow-y: auto;
    background-color: #fff;
    padding-bottom: 200rpx;
}

.commonFn-box {
    .content-item-box-title-box {
        font-family: PingFangSC, PingFang SC;
        font-weight: 400;
        font-size: 26rpx;
        color: #444;
        margin-bottom: 48rpx;
        text-align: center;
        margin-top: 82rpx;
    }

    .flexLayout {
        justify-content: flex-start;
        flex-wrap: wrap;

        .card-box {
            width: calc(25% - 16rpx);
            text-align: center;
            box-sizing: border-box;
            margin-bottom: 10rpx;
            margin-right: 16rpx;
            // width: 166rpx;
            height: 140rpx;
            background: #f9fafd;
            border-radius: 20rpx;

            .commonFn-box-img-box {
                width: 68rpx;
                height: 60rpx;
                margin-bottom: 20rpx;
            }

            .commonFn-box-text-box {
                font-family: PingFangSC, PingFang SC;
                font-weight: 400;
                font-size: 22rpx;
                color: #000;
            }
        }
    }
}
</style>
