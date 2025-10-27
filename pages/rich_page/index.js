// pages/rich_page/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    title:'',
    navHeight: 64,
    contentHeight: 10000, 
    content: ''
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
    if(options.title){
      this.setData({
        title: options.title
      })
    }
    if(options.content){
      let content = decodeURIComponent(options.content);
      content = this.imgHandle(content)
      this.setData({
        content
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
    let params = `?title=${this.data.title}&content=${encodeURIComponent(this.data.content)}`
    let url = `/pages/rich_page/index${params}`;
    return {
      title: this.data.title,
      path: url
    }
  },
  onShareTimeline: function () {
    let params = `?title=${this.data.title}&content=${encodeURIComponent(this.data.content)}`
    let url = `/pages/rich_page/index${params}`;
    return {
      title: this.data.title,
      path: url
    }
  },
  imgHandle(content){
    //content = content.replace(/<img/gi, '<img style="max-width:100%;height:auto;display:block" ')
                                        // .replace(/<section/g, '<div')
                                        // .replace(/\/section>/g, '\div>');
    content = content.replace(/\<img/gi, '<img class="rich-img" ');
    return content;
  }
})