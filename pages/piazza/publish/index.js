// pages/piazza/publish/index.js
import PiazzaAPI from "../../../api/piazza"
const storageManager = require("../../../utils/storage-manager");
Page({

  /**
   * 页面的初始数据
   */
  data: {
    navHeight: 64,
    contentHeight: 10000, 
    tabbarHeight:0,
    content:"",
    picList:[],
    postStatus:false,
  },

  init: function () {
    this.setData({
      navHeight: getApp().globalData.navHeight,
      contentHeight: getApp().globalData.contentHeight,
      tabbarHeight: getApp().globalData.tabbarHeight
    });
  },

  // 图片回传
  picChange(e){
    console.log(e.detail);
    this.setData({
      picList : e.detail,
    })
  },

  // 发布帖子
  addPostCreate(){
    if(this.data.postStatus) return;
    this.setData({
      postStatus:true,
    })
    if(!this.data.content){
      wx.$toastError("请输入内容");
      return false;
    }
    let data = {
      pics : JSON.stringify(this.data.picList),
      content : this.data.content
    }
    PiazzaAPI.create({
      data:data,
      success: async(res)=>{
        await storageManager.set("noticeRefresh",1);
        setTimeout(() => {
          wx.navigateBack({
            delta: 1,
          })
        }, 1000);
      },
      complete: ()=>{
        this.setData({
          postStatus:true,
        })
      }
    })  
  },
 

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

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

  },

  // 双向数据绑定会警告
  fn(){ return; }
})