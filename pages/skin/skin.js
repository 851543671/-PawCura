const store = require('../../utils/data')

Page({
  data: {
    imagePath: '/design/images/skin-sample.svg',
    symptoms: [
      { name: '瘙痒', selected: true },
      { name: '红肿', selected: true },
      { name: '掉毛', selected: false },
      { name: '结痂', selected: false },
      { name: '渗出', selected: false }
    ],
    selectedSymptoms: ['瘙痒', '红肿'],
    duration: '3 天',
    location: '后腿内侧',
    note: '最近抓挠变多，局部发红，没有明显出血，精神和食欲基本正常。'
  },

  chooseImage(event) {
    const source = event.currentTarget.dataset.source
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: [source],
      success: (res) => {
        const file = res.tempFiles && res.tempFiles[0]
        this.setData({
          imagePath: file ? file.tempFilePath : this.data.imagePath
        })
      },
      fail: () => {
        wx.showToast({
          title: '未选择图片',
          icon: 'none'
        })
      }
    })
  },

  toggleSymptom(event) {
    const name = event.currentTarget.dataset.name
    const symptoms = this.data.symptoms.map((symptom) => {
      if (symptom.name !== name) return symptom
      return {
        ...symptom,
        selected: !symptom.selected
      }
    })
    const selectedSymptoms = symptoms.filter((symptom) => symptom.selected).map((symptom) => symptom.name)
    this.setData({
      symptoms,
      selectedSymptoms
    })
  },

  inputDuration(event) {
    this.setData({ duration: event.detail.value })
  },

  inputLocation(event) {
    this.setData({ location: event.detail.value })
  },

  inputNote(event) {
    this.setData({ note: event.detail.value })
  },

  startAnalyze() {
    if (!this.data.imagePath) {
      wx.showToast({
        title: '请先上传图片',
        icon: 'none'
      })
      return
    }

    const result = store.buildSkinResult({
      image: this.data.imagePath,
      symptoms: this.data.selectedSymptoms,
      duration: this.data.duration,
      location: this.data.location,
      note: this.data.note
    })
    const record = store.saveResultRecord(result, {
      title: `${this.data.location || '局部皮肤'}照片参考`,
      summary: `${result.riskText} · ${result.observationWindow}`,
      content: this.data.note
    })
    store.saveLastResult({
      ...result,
      savedRecordId: record && record.id
    })

    wx.showToast({
      title: '已生成参考',
      icon: 'success'
    })
    setTimeout(() => {
      wx.navigateTo({
        url: '/pages/result/result'
      })
    }, 350)
  }
})
