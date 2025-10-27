// components/Index/Mine/index.js
import UserAPI from '../../../api/user.js';
const storageManager = require("../../../utils/storage-manager");
Component({
  pageLifetimes: {
    show: function() {
      if(!this.data.mainShow){
        this.checkRefresh();
      }
      // 页面被展示
    },
    hide: function() {
      // 页面被隐藏
    },
    resize: function(size) {
      // 页面尺寸变化
    }
  },
  /**
   * 组件的属性列表
   */
  properties: {
    mainShow: { // 属性名
      type: Boolean,
      value: false,
      observer: function (newVal, oldVal) {
        //console.log(newVal);
      }
    },
    contentHeight: { // 属性名
      type: String,
      value: false,
      observer: function (newVal, oldVal) {
      }
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    userInfo: null,
    uploadList:[
      {
        pic:"/res/images/mine/upload_icon.png",
        text:"上传证件",
        page:'/pages/mine/certificate/edit/index'
      },
      {
        pic:"/res/images/mine/look_icon.png",
        text:"证件查看",
        page:'/pages/mine/certificate/index'
      }
    ]

  },

  /**
   * 组件的方法列表
   */
  methods: {
    init: function () {
      console.log("我的初始化");
      this.initPage();
    },
    initPage(){
        this.getUserSimpleInfo();
    },
    gotoLogin(){
      if(!this.data.userInfo){
        wx.navigateTo({
          url: '/pages/login/index',
        })
      } 
    },
    getUserSimpleInfo(){
      if(getApp().globalData.userInfo && getApp().globalData.userInfo.nickName && getApp().globalData.userInfo.nickName != undefined){
        this.setData({
          userInfo: getApp().globalData.userInfo
        })
        return false;
      }
      UserAPI.getUserSimpleInfo({
        success: (res) => {
          //console.log("userInfo:",getApp().globalData.userInfo);
          this.setData({
            userInfo: getApp().globalData.userInfo
          })
        }
      })
     
    },
    checkRefresh() {
      storageManager.get("noticeRefresh").then((res) => {
        if (res) {
          this.getUserSimpleInfo();
          storageManager.set("noticeRefresh", 0)
        }
      });
    },
    // 证件
    gotoPage(e){
      let item = e.currentTarget.dataset.item;
      console.log(item);
     
      if(item && item != undefined){
        wx.navigateTo({
          url: item.page,
        })
       return ;

      }
    },
  }
})
