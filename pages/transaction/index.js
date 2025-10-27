// pages/transaction/index.js
import TransactionAPI from "../../api/transaction";
import {
  TRANSACTION_TAG_LIST,
} from "../../utils/const";
Page({

  /**
   * 页面的初始数据
   */
  data: {
    navHeight: 64,
    contentHeight: 10000,
    tabbarHeight: 0,

    getStatus: false,
    noMore: false,
    page: 1,
    limit: 10,
    tag: 1,
    total: null,
    transactionList: null,
    transactionTitle: null,
    num: 0, //左侧下标
  },

  init: function () {
    this.setData({
      navHeight: getApp().globalData.navHeight,
      contentHeight: getApp().globalData.contentHeight,
      tabbarHeight: getApp().globalData.tabbarHeight,
      transactionTitle: TRANSACTION_TAG_LIST
    });
  },

  // 获取业务列表
  getList() {
    if (this.data.getStatus) return;
    this.setData({
      getStatus: true
    })
    let params = {
      page: this.data.page,
      limit: this.data.limit,
      tag: this.data.tag,
    }
    TransactionAPI.getList({
      data: params,
      success: (res) => {
        console.log("获取业务列表", res);
        let list = res.list;
        if (!list || list.length <= 0) {
          this.setData({
            noMore: true
          })
        }
        if (this.data.page != 1) {
          list = this.data.postList.concat(list);
        }
        this.setData({
          transactionList: list,
          total: res.total,
        });
      },
      complete: () => {
        this.setData({
          getStatus: false
        })
      }
    })
  },

  // 切换左侧功能
  setKey(event) {
    let index = event.target.dataset.index; //下标
    let value = event.target.dataset.value; //分类id
    this.setData({
      num: index,
      tag:value
    })
    this.getList();
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

    if(options.tag && options.tag != undefined){
      let tag = Number(options.tag)
      if(tag != NaN && tag > 0){
        this.setData({
          tag
        })
      }
    }
    console.log("tag",this.data.tag);
    this.getList();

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