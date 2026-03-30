import { type AxiosResp, http } from '@/service/request/http.ts'

export interface AddressVO {
    province: string
    city: string
    district: string
    address: string
    longitude: string
    latitude: string
    adCode: string
    cityCode: string
    townCode: string
}

const LocationService = {
    locationFmt: (params: {
        longitude: number | string
        latitude: number | string
    }): Promise<AxiosResp<AddressVO>> => {
        return http('/crm-app-api/system/area/locationFmt', params, 'get')
    },
}

export default LocationService
