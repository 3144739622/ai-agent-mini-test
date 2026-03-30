/**
 * declare module '@vue/runtime-core'
 *   现调整为
 * declare module 'vue'
 */
import 'vue'

import PinSwiper from '@/components/PinSwiper.vue'
import PinEmpty from '@/components/PinEmpty.vue'
import PinNoMore from '@/components/PinNoMore.vue'
import PinNumberBox from '@/components/PinNumberBox.vue'
import PinProduct from '@/components/PinProduct.vue'
import PinVideo from '@/components/PinVideo.vue'
import PinCustomTabbar from '@/components/PinCustomTabbar.vue'
import Pinfab from '@/components/Pinfab.vue'

declare module 'vue' {
    export interface GlobalComponents {
        PinSwiper: typeof PinSwiper
        PinEmpty: typeof PinEmpty
        PinNoMore: typeof PinNoMore
        PinNumberBox: typeof PinNumberBox
        PinProduct: typeof PinProduct
        PinVideo: typeof PinVideo
        PinCustomTabbar: typeof PinCustomTabbar
        Pinfab: typeof Pinfab
    }

    export interface ComponentCustomProperties {
        $safeArea: WechatMiniprogram.SafeArea & { safeAreaBottom: number }
    }
}
