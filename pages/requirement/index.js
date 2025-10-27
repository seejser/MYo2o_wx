// pages/publish/index.js
import TransactionAPI from "../../api/transaction"
Page({

  /**
   * 页面的初始数据
   */
  data: {
    navHeight: 64,
    contentHeight: 10000,
    tabbarHeight: 0,

    getStatus: false,
    postStatus: false,

    userName: null,
    mobile: null,
    content: null, // 需求描述
    bannerState: false,
    detailData: null,
  },

  init: function () {
    this.setData({
      navHeight: getApp().globalData.navHeight,
      contentHeight: getApp().globalData.contentHeight,
      tabbarHeight: getApp().globalData.tabbarHeight
    });
  },

  create() {
    let userName = this.data.userName;
    let mobile = this.data.mobile;
    let content = this.data.content;
    console.log(mobile);
    if (!userName && userName == undefined) {
      wx.$toastError("联系人不能为空！");
      return;
    }
    if (!content && content == undefined) {
      wx.$toastError("需求不能为空！");
      return;
    }
    this.submitRequirements();
  },
  // 提交需求
  submitRequirements() {
    if (this.data.postStatus) return;
    this.setData({
      postStatus: true
    })
    let params = {
      name: this.data.userName,
      mobile : this.data.mobile,
      content : this.data.content,
    }
    let transaction = this.data.id;
    if (transaction && transaction != undefined) {
      params.transaction = transaction
    }
    console.log("params>",params);
    TransactionAPI.create({
      data: params,
      success: (res) => {
        setTimeout(() => {
          wx.navigateBack({
            delta: 1,
          })
        }, 1000);
      },
      complete: () => {
        this.setData({
          postStatus: true,
        })
      }
    })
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
        this.setData({
          detailData: res,
        });
      },
      complete: () => {
        this.setData({
          getStatus: false
        })
      }
    })
  },

  // 双向问题
  fn(){return},
  
  // 登陆验证
  loginVerification(){
    const userInfo = wx.getStorageSync('userInfo');
    if(!userInfo || userInfo == undefined){
      wx.$toastError("请先登陆");
      setTimeout(() => {
        wx.navigateTo({
          url: '/pages/login/index'
        })
      },500);
    }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.loginVerification();
    console.log(options);
    if (options.id && options.id != undefined) {
      this.setData({
        id: options.id,
        bannerState: true,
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
  onShareAppMessage() {

  }
})