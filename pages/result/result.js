const store = require('../../utils/data')

Page({
  data: {
    result: null,
    saved: false,
    dateMonth: '',
    dateDay: ''
  },

  onLoad() {
    const result = store.getLastResult()
    const now = new Date()
    const saved = Boolean(result && result.savedRecordId && store.getRecords().some((record) => record.id === result.savedRecordId))
    this.setData({
      result,
      saved,
      dateMonth: String(now.getMonth() + 1).padStart(2, '0'),
      dateDay: String(now.getDate()).padStart(2, '0')
    })
  },

  saveRecord() {
    const result = this.data.result
    if (!result) {
      wx.showToast({
        title: '暂无可保存的报告',
        icon: 'none'
      })
      return
    }

    if (this.data.saved) {
      wx.showToast({
        title: '已经保存过了',
        icon: 'none'
      })
      return
    }

    const record = store.saveResultRecord(result)

    this.setData({
      saved: true,
      result: {
        ...result,
        savedRecordId: record && record.id
      }
    })
    wx.showToast({
      title: '已保存',
      icon: 'success'
    })
  },

  goAsk() {
    wx.redirectTo({
      url: '/pages/ai-chat/ai-chat'
    })
  },

  showVetGuide() {
    wx.showModal({
      title: '就医前准备',
      content: '请记录症状开始时间、精神食欲、呕吐腹泻次数、误食种类和重量，并带上照片或视频给线下宠物医院查看。',
      showCancel: false
    })
  }
})
