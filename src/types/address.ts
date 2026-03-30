export interface AddressItem {
    id?: string
    name: string
    phone: string
    region: string[]
    address: string
    isDefault: boolean
}

export interface AddressFormData {
    id?: string
    name: string
    phone: string
    region: string
    address: string
    isDefault: boolean
}
