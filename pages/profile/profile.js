const store = require('../../utils/data')

Page({
  data: {
    pets: [],
    currentPet: {}
  },

  onShow() {
    this.refreshPets()
  },

  refreshPets() {
    this.setData({
      pets: store.getPets(),
      currentPet: store.getCurrentPet()
    })
  },

  switchPet(event) {
    const petId = event.currentTarget.dataset.id
    store.setCurrentPet(petId)
    this.refreshPets()
    wx.showToast({
      title: '已切换宠物',
      icon: 'success'
    })
  },

  addPet() {
    wx.navigateTo({
      url: '/pages/pet-create/pet-create'
    })
  },

  showPrivacy() {
    wx.showModal({
      title: '隐私协议与授权',
      content: '我们会把宠物档案、图片和健康记录用于本次健康管理展示。后续如果用于模型训练，需要单独获得授权。',
      showCancel: false
    })
  },

  showDisclaimer() {
    wx.showModal({
      title: 'AI 免责声明',
      content: store.DISCLAIMER,
      showCancel: false
    })
  },

  contactService() {
    wx.showToast({
      title: '客服入口待接入',
      icon: 'none'
    })
  },

  goPage(event) {
    wx.navigateTo({
      url: event.currentTarget.dataset.url
    })
  },

  switchMain(event) {
    wx.redirectTo({
      url: event.currentTarget.dataset.url
    })
  }
})
