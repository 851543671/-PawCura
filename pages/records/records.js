const store = require('../../utils/data')

Page({
  data: {
    pet: {},
    allRecords: [],
    records: [],
    currentTime: '',
    currentDate: ''
  },

  onShow() {
    this.refreshRecords()
  },

  refreshRecords() {
    const allRecords = store.getRecords()
    const now = new Date()
    const hour = String(now.getHours()).padStart(2, '0')
    const minute = String(now.getMinutes()).padStart(2, '0')
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    this.setData({
      pet: store.getCurrentPet(),
      allRecords,
      records: allRecords,
      currentTime: `${hour}:${minute}`,
      currentDate: `${month}/${day}`
    })
  },

  openRecord(event) {
    const id = event.currentTarget.dataset.id
    const record = this.data.allRecords.find((item) => item.id === id)
    if (!record) return

    wx.showActionSheet({
      itemList: ['查看详情', '删除记录'],
      success: (res) => {
        if (res.tapIndex === 0) {
          wx.showModal({
            title: record.title,
            content: `${record.createdAt}\n${record.content || record.summary}`,
            showCancel: false
          })
        }
        if (res.tapIndex === 1) {
          this.confirmDelete(record)
        }
      }
    })
  },

  confirmDelete(record) {
    wx.showModal({
      title: '删除健康记录',
      content: '删除后这条记录不会再显示。确定删除吗？',
      confirmText: '删除',
      confirmColor: '#d84542',
      success: (res) => {
        if (!res.confirm) return
        store.deleteRecord(record.id)
        this.refreshRecords()
        wx.showToast({
          title: '已删除',
          icon: 'success'
        })
      }
    })
  },

  switchMain(event) {
    wx.redirectTo({
      url: event.currentTarget.dataset.url
    })
  }
})
