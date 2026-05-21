const store = require('../../utils/data')

Page({
  data: {
    pet: {},
    latestRecord: null,
    currentTime: '',
    todayText: '',
    question: '',
    healthExamples: [
      '狗狗今天吐了一次，要不要去医院？',
      '猫咪一直挠耳朵，可能要注意什么？',
      '狗狗便便变软，可以先观察吗？'
    ],
    foodExamples: [
      '鸡胸肉适合狗狗吃吗？',
      '猫咪能吃牛肉吗？',
      '葡萄能喂狗狗吗？'
    ]
  },

  onShow() {
    const pet = store.getCurrentPet()
    const records = store.getRecords()
    const now = new Date()
    const hour = String(now.getHours()).padStart(2, '0')
    const minute = String(now.getMinutes()).padStart(2, '0')
    this.setData({
      pet,
      latestRecord: records[0] || null,
      currentTime: `${hour}:${minute}`,
      todayText: `${now.getMonth() + 1}月${now.getDate()}日`
    })
  },

  goPage(event) {
    wx.navigateTo({
      url: event.currentTarget.dataset.url
    })
  },

  inputQuestion(event) {
    this.setData({
      question: event.detail.value
    })
  },

  sendQuestion() {
    const question = this.data.question.trim()
    if (!question) {
      wx.showToast({
        title: '先输入想问的问题',
        icon: 'none'
      })
      return
    }

    wx.navigateTo({
      url: `/pages/ai-chat/ai-chat?question=${encodeURIComponent(question)}`
    })
  },

  askExample(event) {
    const question = event.currentTarget.dataset.text
    wx.navigateTo({
      url: `/pages/ai-chat/ai-chat?question=${encodeURIComponent(question)}`
    })
  },

  checkFood(event) {
    const food = event.currentTarget.dataset.text || ''
    wx.navigateTo({
      url: `/pages/food/food?food=${encodeURIComponent(food)}`
    })
  }
})
