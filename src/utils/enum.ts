interface enumItem {
    [key: string]: Object[]
}

export const enumDataImpl: enumItem = {
    accountAlreadyOpenedTagList: [{ value: '1', active: false, label: '生意通' }],
    orderByFiledList: [
        { value: 'ctime_time', active: false, label: '最新创建' },
        { value: 'update_time', active: false, label: '最新更新' },
    ],
}
