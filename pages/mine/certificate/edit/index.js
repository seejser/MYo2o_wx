// pages/mine/certificate/edit/index.js
import {
  CERTIFICATE_STYLE_LIST
} from "../../../../utils/const";
import CertificateAPI from "../../../../api/certificate";
const storageManager = require("../../../../utils/storage-manager");

Page({

  /**
   * 页面的初始数据
   */
  data: {
    navHeight: 64,
    contentHeight: 10000,
    tabbarHeight: 0,

    getStatus: false,
    styleList: null,
    selectObject: {value:1}, // 选择的类型
    selectArray:['身份证','驾驶证','护照'],
    picList: [],
    certificateList: null,
    item: null,
    index: 0,
    btnText:'提交'
  },
 
  init: function () {
    this.setData({
      navHeight: getApp().globalData.navHeight,
      contentHeight: getApp().globalData.contentHeight,
      tabbarHeight: getApp().globalData.tabbarHeight
    });
  },
  // 上传证件
  uploadCertificate() {
    let item = this.data.item;
    console.log(item);
    if (item) {
      this.postUpdate();
      return;
    }
    this.postCreate();
    return;
  },

  // 获取证件列表
  getList() {
    if (this.data.getStatus) return;
    this.setData({
      getStatus: true
    })
    CertificateAPI.getList({
      success: (res) => {
        console.log("res", res.list);
        this.setData({
          certificateList: res.list
        })
      },
      complete: () => {
        this.setData({
          getStatus: false
        });
      }
    })
  },

  // 添加证件
  postCreate() {
    let style = this.data.selectObject.value;
    let list = this.data.picList;
    if (!style || style == undefined) {
      wx.$toastError("请先选择证件类型");
      return false;
    }
    if (list.length < 1) {
      wx.$toastError("至少选择一张图片");
      return false;
    }
    let params = {
      style,
      pics: JSON.stringify(list)
    }
    CertificateAPI.create({
      data: params,
      success: () => {
        setTimeout(() => {
          wx.navigateBack({
            delta: 1
          })
        }, 500);
      }
    })
  },

  // 更新证件
  postUpdate() {
    let id = this.data.item._id;
    let style = this.data.selectObject.value;
    let list = this.data.picList;
    if (list.length < 1) {
      wx.$toastError("至少选择一张图片");
      return false;
    }
    let params = {
      id,
      style,
      pics: JSON.stringify(list)
    }
    CertificateAPI.update({
      data: params,
      success: async() => {
        await storageManager.set("noticeRefresh",1);
        setTimeout(() => {
          wx.navigateBack({
            delta: 1
          })
        }, 500);
      }
    })
  },
  // 选择模式
  bindPickerChange: function(e) {
    let value = e.detail.value;
    let styleList = this.data.styleList;
    console.log("styleList",styleList);
    if(styleList && styleList !=undefined){
      this.setData({
        index: value,
        selectObject:styleList[value],
        picList:[],
        btnText:'提交'
      })
    }
  },
  
  
  // 图片回传
  picChange(e) {
    console.log(e.detail);
    this.setData({
      picList: e.detail,
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.getList();

    if(options.item){
      let item = JSON.parse(options.item)
      console.log("item",item);
      if(item && item != undefined){
        this.setData({
          selectObject:item,
          picList:item.pics,
          item:item,
          index:item.style - 1,
          btnText:'更新证件'
        })
      }
    }

    this.setData({
      styleList: CERTIFICATE_STYLE_LIST
    })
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