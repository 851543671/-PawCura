const store = require('../../utils/data')

Page({
  data: {
    pet: {},
    foodName: '鸡胸肉',
    quickFoods: ['鸡胸肉', '牛肉', '南瓜', '鸡蛋', '三文鱼', '每天吃多少狗粮', '葡萄', '巧克力', '洋葱'],
    result: null,
    summaryText: ''
  },

  onLoad(options) {
    if (options && options.food) {
      this.setData({
        foodName: decodeURIComponent(options.food)
      })
    }
  },

  onShow() {
    this.setData({
      pet: store.getCurrentPet()
    })
  },

  inputFood(event) {
    this.setData({
      foodName: event.detail.value
    })
  },

  pickFood(event) {
    this.setData({
      foodName: event.currentTarget.dataset.food
    }, () => {
      this.analyzeFood()
    })
  },

  analyzeFood() {
    const foodName = this.data.foodName.trim()
    if (!foodName) {
      wx.showToast({
        title: '请输入食物名称',
        icon: 'none'
      })
      return
    }

    const result = store.buildFoodResult(foodName)
    store.saveLastResult(result)
    this.setData({
      result,
      summaryText: result.whyText || result.possibleDirections[0]
    })
  },

  viewResult() {
    wx.navigateTo({
      url: '/pages/result/result'
    })
  }
})
