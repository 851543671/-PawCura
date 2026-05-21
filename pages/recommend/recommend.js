const store = require('../../utils/data')

Page({
  data: {
    doctorList: [],
    hospitalList: []
  },

  onLoad() {
    const list = store.getRecommendations()
    this.setData({
      doctorList: list.filter((item) => item.type === 'doctor'),
      hospitalList: list.filter((item) => item.type === 'hospital')
    })
  },

  copyContact(event) {
    const contact = event.currentTarget.dataset.contact
    wx.setClipboardData({
      data: contact,
      success: () => {
        wx.showToast({
          title: '联系方式已复制',
          icon: 'success'
        })
      }
    })
  }
})
