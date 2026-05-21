const store = require('../../utils/data')

Page({
  data: {
    genderOptions: ['男孩', '女孩', '未知'],
    neuterOptions: ['已绝育', '未绝育', '不确定'],
    genderIndex: 0,
    neuterIndex: 0,
    form: {
      name: '',
      species: 'dog',
      speciesText: '狗狗',
      breed: '',
      gender: '男孩',
      ageText: '',
      weightKg: '',
      neutered: '不确定',
      vaccineStatus: '',
      dewormStatus: '',
      allergyHistory: '暂无'
    }
  },

  selectSpecies(event) {
    const species = event.currentTarget.dataset.value
    this.setData({
      'form.species': species,
      'form.speciesText': species === 'cat' ? '猫咪' : '狗狗',
      'form.breed': ''
    })
  },

  inputChange(event) {
    const field = event.currentTarget.dataset.field
    this.setData({
      [`form.${field}`]: event.detail.value
    })
  },

  pickGender(event) {
    const index = Number(event.detail.value)
    this.setData({
      genderIndex: index,
      'form.gender': this.data.genderOptions[index]
    })
  },

  pickNeuter(event) {
    const index = Number(event.detail.value)
    this.setData({
      neuterIndex: index,
      'form.neutered': this.data.neuterOptions[index]
    })
  },

  savePet() {
    const form = this.data.form
    if (!form.name.trim()) {
      wx.showToast({
        title: '请填写宠物昵称',
        icon: 'none'
      })
      return
    }

    store.addPet(form)
    wx.showToast({
      title: '档案已保存',
      icon: 'success'
    })
    setTimeout(() => {
      wx.redirectTo({
        url: '/pages/home/home'
      })
    }, 350)
  }
})
