<template>
  <view class="container">
    <scroll-view class="chat-box" scroll-y :scroll-into-view="scrollTo">
      <view
        v-for="(item, index) in messageList"
        :key="index"
        class="message"
        :class="item.role === 'user' ? 'user-msg' : 'ai-msg'"
      >
        <view class="content">{{ item.content }}</view>
      </view>
      <view id="bottom"></view>
    </scroll-view>

    <view class="input-box">
      <input v-model="inputText" placeholder="请输入问题..." @confirm="sendMessage" />
      <button @click="sendMessage" :disabled="loading">发送</button>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, markRaw } from 'vue'

const inputText = ref('')
const loading = ref(false)
const scrollTo = ref('')
const messageList = ref([
  { role: 'ai', content: '你好！我是AI智能体助手～' }
])

// 强制刷新列表（UniApp 小程序必渲染方案）
const forceUpdate = () => {
  messageList.value = [...messageList.value]
}

// 流式打字机（100% 生效）
const typeWrite = async (msgObj, fullText) => {
  msgObj.content = ''
  forceUpdate()

  for (let i = 0; i < fullText.length; i++) {
    msgObj.content = fullText.slice(0, i + 1)
    forceUpdate()
    await new Promise((r) => setTimeout(r, 20))
    scrollToBottom()
  }
}

// 发送消息
const sendMessage = async () => {
  if (!inputText.value.trim() || loading.value) return

  const userMsg = inputText.value
  messageList.value.push({ role: 'user', content: userMsg })
  inputText.value = ''
  forceUpdate()
  scrollToBottom()

  loading.value = true
  const aiMsg = { role: 'ai', content: '' }
  messageList.value.push(aiMsg)
  forceUpdate()
  scrollToBottom()

  try {
    const res = await uni.request({
      url: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
      method: 'POST',
      header: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer acae68c2a37c4a98b5f39601b38aa6c7.chntMEbWXkKfEL9e'
      },
      data: JSON.stringify({
        model: "glm-3-turbo",
        messages: [
          { role: "user", content: userMsg }
        ]
      })
    })

    const fullText = res.data.choices[0].message.content
    await typeWrite(aiMsg, fullText)

  } catch (err) {
    console.error('错误', err)
    uni.showToast({ title: '请求失败', icon: 'none' })
  } finally {
    loading.value = false
  }
}

const scrollToBottom = () => {
  scrollTo.value = 'bottom'
  setTimeout(() => {
    scrollTo.value = 'bottom'
  }, 60)
}

onMounted(() => {
  scrollToBottom()
})
</script>

<style scoped>
.container {
  padding: 20rpx;
  height: 100vh;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}
.chat-box {
  flex: 1;
  margin-bottom: 20rpx;
}
.message {
  margin-bottom: 20rpx;
  max-width: 70%;
}
.user-msg {
  margin-left: auto;
}
.ai-msg {
  margin-right: auto;
}
.content {
  padding: 20rpx;
  border-radius: 16rpx;
  background: #f1f1f1;
}
.user-msg .content {
  background: #007aff;
  color: white;
}
.input-box {
  display: flex;
  gap: 20rpx;
  align-items: center;
}
input {
  flex: 1;
  height: 80rpx;
  border: 1rpx solid #eee;
  border-radius: 40rpx;
  padding: 0 20rpx;
}
button {
  height: 80rpx;
}
</style>