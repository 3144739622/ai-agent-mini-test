import type { MenuItem } from '@/pages/index/utils/indexEnumTypes'
import { ymSingleSc } from '@/utils/ymSingleSc'

export const enumList: MenuItem[] = [
    {
        icon: 'crm_mini_17',
        text: '商机',
        permission: 'crm.business.businessList',
        path: '/pages/business/businessList',
    },
    {
        icon: 'crm_mini_8',
        text: '客户',
        permission: 'crm.customer.customerList',
        path: '/pages/customer/customerList',
    },
    {
        icon: 'crm_mini_52',
        text: '货架管理',
        permission: 'crm.customer.customerList',
        path: '/pages/shelves/shelvesStoreList',
    },
    {
        icon: 'crm_mini_16',
        text: '拜访',
        permission: 'crm.visiting.visitingList',
        path: '/pages/visiting/index',
    } /*{
      icon: 'crm_mini_9',
      text: '补货单',
      permission: 'crm.order.ReplenishmentOrder',
  }*/,
    {
        icon: 'crm_mini_23',
        text: '合同',
        permission: 'crm.contract',
        path: '/pages/contract/list',
    } /*
    {
        icon: 'crm_mini_20',
        text: '铺货单',
        permission: 'crm.shop.shopOrder',
    }*/,
    {
        icon: 'crm_mini_20',
        text: '门店',
        permission: 'crm.store.storeList',
        path: '/pages/store/storeList',
    },
    {
        icon: 'crm_mini_55',
        text: '客户联系人',
        permission: 'crm.customer.customerContactList',
        path: '/pages/customer/customerContactList',
    },
    {
        icon: 'crm_mini_54',
        text: '客户公海',
        permission: 'crm.customer.customerHighSeasList',
        path: '/pages/customer/customerHighSeasList',
    } /*
    {
        icon: 'crm_mini_57',
        text: '线上店铺',
        permission: 'crm.store.onlineStore',
    },*/,
    {
        icon: 'crm_mini_81',
        text: '问题反馈',
        permission: 'crm.feedback',
        path: '/pages/feedback/index',
    },
    {
        icon: 'crm_mini_store_11',
        text: '铺货订单',
        permission: 'crm.flash.distribution',
        path: '/pages/flash/distribution/index',
    },
    {
        icon: 'crm_mini_store_9',
        text: '海博订单',
        permission: 'crm.flash.haibo',
        path: '/pages/flash/haibo/index',
    },
    {
        icon: 'crm_mini_store_2',
        text: '美团',
        permission: 'crm.online.store.meituan',
        path: '/pages/flash/store/index?mode=MEI_TUAN',
    },
    {
        icon: 'crm_mini_store_1',
        text: '饿了么',
        permission: 'crm.online.store.elm',
        path: '/pages/flash/store/index?mode=E_L_M',
    },
    {
        icon: 'crm_mini_store_3',
        text: '京东到家',
        permission: 'crm.online.store.jd_home',
        path: '/pages/flash/store/index?mode=JD_HOME',
    },
    {
        icon: 'crm_mini_store_8',
        text: '抖音小时达',
        permission: 'crm.online.store.tiktok_hour',
        path: '/pages/flash/store/index?mode=TIKTOK_HOUR',
    },
    {
        icon: 'crm_mini_store_7',
        text: '抖音来客',
        permission: 'crm.online.store.tiktok_visitor',
        path: '/pages/flash/store/index?mode=TIKTOK_VISITOR',
    },
    {
        icon: 'crm_mini_store_4',
        text: '天猫小时达',
        permission: 'crm.online.store.t_mall_hourly_delivery',
        path: '/pages/flash/store/index?mode=T_MALL_HOURLY_DELIVERY',
    },
    {
        icon: 'crm_mini_store_5',
        text: '淘鲜达',
        permission: 'crm.online.store.tao_xian_da',
        path: '/pages/flash/store/index?mode=TAO_XIAN_DA',
    },
    {
        icon: 'crm_mini_store_6',
        text: '快手',
        permission: 'crm.online.store.k_wai',
        path: '/pages/flash/store/index?mode=K_WAI',
    },
    {
        icon: 'crm_mini_store_10',
        text: '补货工单',
        permission: 'crm.store.order.buhuo',
        path: '/pages/flash/replenish/index',
    },
    {
        icon: 'crm_mini_18',
        text: '溯源查询',
        permission: 'crm.originContext',
        path: '/pages/yunma/originContent/originContent?code=',
        handle: 'scan',
        fn: ymScan,
    },
    {
        icon: 'crm_mini_58',
        text: '发货查询',
        permission: 'crm.sendRecords',
        handle: 'scan',
        path: '/pages/yunma/sendRecords/sendRecords?code=',
        fn: ymScan,
    },
    {
        icon: 'crm_mini_59_1',
        text: '防伪码作废',
        permission: 'crm.scInvalid',
        path: '/pages/repealSn/repeals',
    },
]

function ymScan(data: string) {
    return ymSingleSc({ text: data })
}
