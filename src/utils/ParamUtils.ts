export const filteredQuery = (query: any) => {
    return Object.entries(query).reduce((acc, [key, value]) => {
        if (value !== null) {
            acc[key] = value
        }
        return acc
    }, {})
}
