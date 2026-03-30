export default {
    value: {
        type: Number,
        default: 0,
    },
    modelValue: {
        type: Number,
        default: 0,
    },
    tabs: {
        type: Array,
        default() {
            return []
        },
    },
    bgColor: {
        type: String,
        default: '#fff',
    },
    padding: {
        type: String,
        default: '0',
    },
    color: {
        type: String,
        default: '#000',
    },
    activeColor: {
        type: String,
        default: '#000',
    },
    fontSize: {
        type: String,
        default: '28rpx',
    },
    activeFontSize: {
        type: String,
        default: '28rpx',
    },
    bold: {
        type: Boolean,
        default: true,
    },
    scroll: {
        type: Boolean,
        default: true,
    },
    height: {
        type: String,
        default: '70rpx',
    },
    lineColor: {
        type: String,
        default: '#FFDC00',
    },
    lineHeight: {
        type: [String, Number],
        default: '12rpx',
    },
    lineScale: {
        type: Number,
        default: 0.7,
    },
    lineRadius: {
        type: String,
        default: '0',
    },
    pills: {
        type: Boolean,
        default: false,
    },
    pillsColor: {
        type: String,
        default: '#2979ff',
    },
    pillsBorderRadius: {
        type: String,
        default: '10rpx',
    },
    field: {
        type: String,
        default: '',
    },
    fixed: {
        type: Boolean,
        default: false,
    },
    paddingItem: {
        type: String,
        default: '0 22rpx',
    },
    lineAnimation: {
        type: Boolean,
        default: true,
    },
    zIndex: {
        type: Number,
        default: 1993,
    },
    justifycontent: {
        type: String,
        default: '',
    },
}
