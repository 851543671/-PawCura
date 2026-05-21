const store = require('../../utils/data')

Page({
  data: {
    agreed: false
  },

  onLoad() {
    if (store.hasAgreedPrivacy()) {
      this.setData({ agreed: true })
    }
  },

  toggleAgree() {
    this.setData({ agreed: !this.data.agreed })
  },

  handleLogin() {
    if (!this.data.agreed) {
      wx.showToast({
        title: '请先同意协议',
        icon: 'none'
      })
      return
    }

    store.setPrivacyAgreed()
    const hasPets = store.hasStoredPets()
    wx.showToast({
      title: '登录成功',
      icon: 'success'
    })

    setTimeout(() => {
      wx.redirectTo({
        url: hasPets ? '/pages/home/home' : '/pages/pet-create/pet-create'
      })
    }, 350)
  }
})
