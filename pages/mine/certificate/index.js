// pages/mine/certificate/index.js
import CertificateAPI from "../../../api/certificate"
import { CERTIFICATE_STYLE_MAP } from "../../../utils/const";
const storageManager = require("../../../utils/storage-manager");

Page({

  /**
   * 页面的初始数据
   */
  data: {
    navHeight: 64,
    contentHeight: 10000,
    tabbarHeight: 0,

    // 证件
    certificateList: [{
        value: 1,
        bdc: '#91BBE0',
        bgc: 'linear-gradient(180deg, #99C9F4 0%, #D4E8FA 100%)',
        color: '#194F7E',
      },
      {
        value: 2,
        bdc: '#91BBE0',
        bgc: 'linear-gradient(180deg, #7CE1B1 0%, #BFE5D3 100%)',
        color: '#296548'
      },
      {
        value: 3,
        bdc: '#D7AB6F',
        bgc: 'linear-gradient(180deg, #FCD5A0 0%, #FAF2DC 100%)',
        color: '#644B27'
      },
    ],

    certificateId: null,
    getStatus: false,
    operationShow: false
  },

  init: function () {
    this.setData({
      navHeight: getApp().globalData.navHeight,
      contentHeight: getApp().globalData.contentHeight,
      tabbarHeight: getApp().globalData.tabbarHeight
    });
  },
  checkRefresh() {
    storageManager.get("noticeRefresh").then((res) => {
      if (res) {
        this.getList();
        storageManager.set("noticeRefresh", 0)
      }
    });
  },
  getList() {
    if (this.data.getStatus) return;
    this.setData({
      getStatus: true
    })
    let certificateList = this.data.certificateList
    CertificateAPI.getList({
      success: (res) => {
        console.log("res", res.list);
        let list = res.list;
        list.forEach(ele => {
          let num = ele.style;
          certificateList[num - 1] = Object.assign({}, certificateList[num - 1], ele)
          certificateList[num - 1].name = CERTIFICATE_STYLE_MAP[num];
          this.setData({
            certificateList,
          })
        });
      },
      complete: () => {
        this.setData({
          getStatus: false
        });
      }
    })
  },

  deleteCertificate() {
    let id = this.data.certificateItem._id
    let certificateList = this.data.certificateList;
    if (!id && id == undefined) {
      return;
    }
    let params = {
      id,
    }
    CertificateAPI.certificateDelete({
      data: params,
      success: () => {
        wx.$toastSuccess("删除成功");
        certificateList.forEach(ele => {
          if (ele._id == id) {
            ele._id = ''
          }
        })
        this.getList();
        this.setData({
          certificateList
        })
      },
      complete: () => {
        this.setData({
          operationShow: false,
        })
      }
    })
  },

  // 操作
  operationsSwitch(e) {
    console.log(e.currentTarget.dataset.item);

    this.setData({
      operationShow: !this.data.operationShow,
      certificateItem: e.currentTarget.dataset.item
    })
  },

  // 删除，
  delCertificate() {
    let than = this;
    wx.showModal({
      title: '删除',
      content: '是否删除证件',
      success (res) {
        if (res.confirm) {
          than.deleteCertificate();
        } else if (res.cancel) {
          than.setData({
            operationShow: false,
          })
        }
      }
    })
  },

  updateCertificate() {
    let certificateItem = this.data.certificateItem
    console.log(certificateItem);
    let params = certificateItem;
    params = JSON.stringify(params)
    this.setData({
      operationShow: false,
    })
    wx.navigateTo({
      url: '/pages/mine/certificate/edit/index?item=' + params,
    })
  },
  



  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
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
    this.checkRefresh();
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