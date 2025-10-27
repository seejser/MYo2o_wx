// pages/transaction/detail/index.js
import TransactionAPI from "../../../api/transaction"
Page({

  /**
   * 页面的初始数据
   */
  data: {
    navHeight: 64,
    contentHeight: 10000,
    tabbarHeight: 0,
    getStatus: false,
    id: null,
    noMore: null,
    detailData: null,
    content: null, // 富文本
    phoneNumber: '0169035123'
  },
  makePhoneCall() {
    const { phoneNumber } = this.data
    wx.makePhoneCall({
      phoneNumber,
      success: () => {
        console.log('拨打电话成功')
      },
      fail: () => {
        wx.showToast({
          title: '拨打电话失败',
          icon: 'none'
        })
      }
    })
  },
  init: function () {
    this.setData({
      navHeight: getApp().globalData.navHeight,
      contentHeight: getApp().globalData.contentHeight,
      tabbarHeight: getApp().globalData.tabbarHeight
    });
  },

  // 获取业务详情
  getDetail() {
    if (this.data.getStatus) return;
    this.setData({
      getStatus: true
    })
    let id = this.data.id;
    TransactionAPI.getDetail({
      data: {
        id
      },
      success: (res) => {
        console.log("获取业务详情", res);
        let content = res.content.replace(/<img/gi, '<img style="max-width:100%;height:auto"')
        this.setData({
          detailData: res,
          content: content
        });
      },
      complete: () => {
        this.setData({
          getStatus: false
        })
      }
    })
  },
  // 跳转提交需求
  gotoPage() {
    let id = this.data.id;
    if (id && id != undefined) {
      console.log(id);
      wx.navigateTo({
        url: '/pages/requirement/index?id=' + id,
      })
      return;
    }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log(options);
    if (options.id && options.id != undefined) {
      this.setData({
        id: options.id,
      })
      this.getDetail();
    }

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    this.init();
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage(e) {
    console.log(e);
    return {
      title: this.data.detailData.title,
      path: '/pages/transaction/detail/index?id=' + this.data.detailData._id,
      imageUrl: this.data.detailData.pic,
    }
  }
})