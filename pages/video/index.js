// pages/video/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    title:'',
    navHeight: 64,
    contentHeight: 10000, 
    url: ''
  },

  init: function () {
    this.setData({
      navHeight: getApp().globalData.navHeight,
      contentHeight: getApp().globalData.contentHeight
    });
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    console.log("options:",options);
    wx.setNavigationBarTitle({
      title: options.title,
    });
    if(options.url){
      this.setData({
        title: options.title,
        url: options.url
      })
    }
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {
    this.init();
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {
    let params = `?title=${this.data.title}&url=${this.data.url}`
    let url = `/pages/video/index${params}`;
    return {
      title: this.data.title,
      path: url,
    }
  },
  onShareTimeline: function () {
    let params = `title=${this.data.title}&url=${this.data.url}`
    let url = `/pages/video/index${params}`;
    return {
      title: this.data.title,
      query: url,
    }
  },
})