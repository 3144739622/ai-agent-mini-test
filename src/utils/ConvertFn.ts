interface Item {
    label: string
    value: any
    tags?: Array<string>
}

export const convertList = (list: Array<Item>, data: Record<string, any>) => {
    const arr = list.map((item) => convertItem(item, data))

    return arr
}
export const convertItem = (item: Item, data: Record<string, any>) => {
    const obj = {
        ...item,
        value: data[item.value] || '-',
    }

    return obj
}
