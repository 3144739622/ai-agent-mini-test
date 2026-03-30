export interface TreeData {
    id: number
    name: string
    parentId: number
}

export interface TreeNode extends TreeData {
    expand: boolean // 是否展开
    checked: boolean // 是否选中
    row: number //数据层数
    leaf: boolean // 是否是叶子节点
    childrenSize: number
    children: Array<TreeNode>[]
}

export const dataToNodeData = (list: Array<TreeData>): Array<TreeNode> => {
    return list.map((item) => {
        return {
            ...item,
            expand: false,
            checked: false,
            row: 0,
            leaf: false,
            childrenSize: 0,
            children: [],
        }
    })
}

export const listToTree = (list: Array<TreeNode>) => {
    const map = new Map()
    const tree: any[] = []

    // 初始化节点
    list.forEach((item) => {
        item.children = []
        map.set(item.id, item)
    })

    // 构建树结构
    list.forEach((item) => {
        if (item.parentId === 0) {
            tree.push(item)
        } else {
            const parent = map.get(item.parentId)
            if (parent) {
                parent.children.push(item)
            }
        }
    })

    // 设置 row 和 isLeaf
    function setMetadata(nodes: any[], row: number) {
        nodes.forEach((node) => {
            node.row = row
            if (node.children.length > 0) {
                node.leaf = false
                setMetadata(node.children, row + 1)
            } else {
                node.leaf = true
            }
        })
    }

    setMetadata(tree, 1)

    return tree
}
