const store = require('../../utils/data')

Page({
  data: {
    pet: {},
    suggestions: [
      '狗狗今天吐了一次，要不要去医院？',
      '猫咪一直挠耳朵，可能要注意什么？',
      '狗狗便便变软，可以先观察吗？',
      '宠物精神差、不吃东西怎么办？'
    ],
    question: '',
    result: null,
    scrollIntoView: '',
    messages: []
  },

  onLoad(options) {
    const presetQuestion = options && options.question ? decodeURIComponent(options.question) : ''
    this.setData({
      question: presetQuestion
    })
  },

  onShow() {
    this.setData({
      pet: store.getCurrentPet()
    })
  },

  inputQuestion(event) {
    this.setData({
      question: event.detail.value
    })
  },

  useSuggestion(event) {
    const text = event.currentTarget.dataset.text
    this.setData({
      question: text
    })
  },

  goFood() {
    wx.navigateTo({
      url: '/pages/food/food'
    })
  },

  sendQuestion() {
    const question = this.data.question.trim()
    if (!question) {
      wx.showToast({
        title: '先输入问题',
        icon: 'none'
      })
      return
    }

    const result = store.buildAiResult(question)
    store.saveLastResult(result)

    const userMessage = {
      id: `m${Date.now()}`,
      role: 'user',
      content: question
    }
    const aiMessage = {
      id: `m${Date.now() + 1}`,
      role: 'ai',
      content: `${result.riskText}：${result.reasoningSummary} ${result.suggestedActions[0] || ''}`
    }

    this.setData({
      messages: [...this.data.messages, userMessage, aiMessage],
      question: '',
      result,
      scrollIntoView: 'result-card',
    })
  },

  viewResult() {
    if (!this.data.result) return
    wx.navigateTo({
      url: '/pages/result/result'
    })
  },

  goHome() {
    wx.redirectTo({ url: '/pages/home/home' })
  }
})
