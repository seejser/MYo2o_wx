// pages/login/index.js
import UserAPI from '../../api/user';
import InfoAPI from '../../api/info';
import WxMIniAPI from "../../api/wx_mini";
import {
  INFO_STYLE_KEY
} from "../../utils/const";
const storageManager = require("../../utils/storage-manager");
import {
  compareVersion
} from "../../utils/util.js";
import Oss from "../../utils/oss";
Page({

  /**
   * 页面的初始数据
   */
  data: {
    navHeight: 64,
    titleName:'',
    showBack:false,
    returnBackSelf:false,
    pageList:[],
    loginIndex:0,  //0：微信
    userInfo:{},
    code:'',
    loginStatus: false,
    getInfoStatus: false,
    agreeStatus: false,
    userInfoStyle: 1,  //1:根据getUserInfo  2：根据getUserProfile 3:最新的自主设置微信头像昵称
    infoStyleKey:INFO_STYLE_KEY,
    userInfoCustomModalShow:false,
    form:{
      avatarUrl: "https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0",
      nickName:"",
    },
    submitStatus:false,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.checkUserProfile();
    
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
    wx.$toast("请先确认用户隐私政策及用户服务协议");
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

  },
  init: function () {
    this.setData({
      navHeight: getApp().globalData.navHeight,
      tabbarHeight: getApp().globalData.tabbarHeight
    });
  },
  checkUserProfile: function(){
    if (wx.getUserProfile) {
      const version = wx.getSystemInfoSync().SDKVersion;
      if (compareVersion(version, '2.21.3') >= 0) {
        this.setData({
          userInfoStyle: 3
        })
        return;
      }
      this.setData({
        userInfoStyle: 2
      })
    }
  },
  getUserProfile: function(res){
    if(!this.data.agreeStatus){
      wx.$toast("请先确认用户隐私政策及用户服务协议");
      return false;
    }
    wx.getUserProfile({
      desc: '用于完善会员资料', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
      success: (res) => {
        let userInfo = res.userInfo;
        console.log("userInfo:",userInfo);
        wx.login({
          success: async (res) =>{
            let code = await WxMIniAPI.getCodeInfo(res.code);
            console.log("code:",code);
            this.setData({
              userInfo,
              code
            })
            this.login(); //前往登录
          },
          fail:(res) => {
            wx.$toastError("登陆失败");
          }
        })
      },
      fail: (res) => {
        console.log("res:",res);
      }
    })
    return false;
    
  },
  bindgetuserinfo: function(res){
    if(!this.data.agreeStatus){
      wx.$toast("请先确认服务条款及隐私协议");
      return false;
    }
    let userInfo = res.detail.userInfo;
    let that = this;
    wx.getSetting({
      success (res) {
        console.log(res.authSetting);
        if(res.authSetting["scope.userInfo"] == true){
          wx.login({
            success: async (res) =>{
              let code = await WxMIniAPI.getCodeInfo(res.code);
              console.log("code:",code);
              that.setData({
                userInfo,
                code,
              })
              this.login(); //前往登录
            },
            fail:(res) => {
              wx.$toastError("登陆失败");
            }
          })
        }
      }
    })
    return false;
    
  },
  login: async function(){
    if(this.data.loginStatus) return;
    if(!this.data.userInfo){
      wx.$toast("用户信息异常");
      return;
    }
    if(!this.data.userInfo.nickName || this.data.userInfo.nickName == undefined){
      wx.$toast("昵称不能为空");
      return;
    }
    if(!this.data.userInfo.avatarUrl || this.data.userInfo.avatarUrl == undefined){
      wx.$toast("头像不能为空");
      return;
    }
    this.setData({
      loginStatus: true
    })
    
    UserAPI.login({
      data:{
        nickName: this.data.userInfo.nickName,
        avatarUrl: this.data.userInfo.avatarUrl,
        code: this.data.code,
      },
      success: async (res) => {
        let {code,msg,data} = res;
        this.setData({
          loginIndex: 0,  //回到开始登陆状态
        })
        if(code !=  0){
          wx.$toast(msg);
          return false;
        }
        console.log("res:",res);

        let {userInfo,token} = data;

        wx.setStorage({
          key:"userInfo",
          data:JSON.stringify(userInfo)
        })

        wx.setStorage({
          key:"token",
          data:token
        })

        getApp().globalData.userInfo = userInfo;
        getApp().globalData.token = token;
        await storageManager.set("noticeRefresh",1);
        wx.navigateBack({
          delta: -1,
        })
        
      },
      complete: ()=>{
        this.setData({
          loginStatus: false
        })
      }
    })
  },
  getPrivacy(){
    if(!this.data.infoStyleKey){
      return false;
    }
    this.getInfo(this.data.infoStyleKey.privacy_agreement,"用户隐私政策");

  },
  getUserAgreement(){
    if(!this.data.infoStyleKey){
      return false;
    }
    this.getInfo(this.data.infoStyleKey.user_agreement,"用户服务协议"); 
  },
  getInfo(style,title){
    if(this.data.getInfoStatus) return false;
    this.setData({
      getInfoStatus: true
    });
    InfoAPI.getInfo({
      data:{
        style
      },
      success:(res) => {
        let detail = res;
        let params = `?title=${title}&content=${encodeURIComponent(detail.content)}`
        wx.navigateTo({
          url: `/pages/rich_page/index${params}`,
        })
      },
      complete:() => {
        this.setData({
          getInfoStatus: false
        })
      }
    })
  },
  toggleAgree(e){
    let agreeStatus = this.data.agreeStatus;
    this.setData({
      agreeStatus: !agreeStatus
    })
  },
  showUserInfoCustomModal(){
    this.setData({
      userInfoCustomModalShow:true
    })
  },
  hideUserInfoCustomModal(){
    this.setData({
      userInfoCustomModalShow:false
    })
  },
  async onChooseAvatar(e){
    console.log("onChooseAvatar e:",e);
    let tempUrl = e.detail.avatarUrl;
    let ossRes = await Oss.fileUpload(tempUrl);
    console.log("onChooseAvatar ossRes:",ossRes);
    if(ossRes.code == 0){
      let form = this.data.form;
      form.avatarUrl = ossRes.data;
      this.setData({
        form
      })
    }else{
      wx.$toast("异常，请重新操作");
    }
  },
  formSubmit(e){
    console.log("formSubmit e:",e);
    if(this.submitStatus) return;
    let commonForm = e.detail.value;
    let form = this.data.form;
    const result = {...form, ...commonForm}  // 返回一个新的对象
    console.log("result:",result);
    if(!result.avatarUrl || result.avatarUrl.indexOf("mmbiz.qpic.cn") != -1){
      wx.$toast("请先上传头像");
      return;
    }
    if(!result.nickName || result.nickName == undefined){
      wx.$toast("请先设置昵称");
      return;
    }
    this.setData({
      userInfo: result,
      submitStatus: true,
    })
    
    wx.login({
      success: async (res) =>{
        let code = await WxMIniAPI.getCodeInfo(res.code);
        console.log("code:",code);
        this.setData({
          code
        })
        this.login(); //前往登录
      },
      fail:(res) => {
        wx.$toastError("登陆失败");
      },
      complete:(res) =>{
        this.setData({
          submitStatus: false,
        });
        this.hideUserInfoCustomModal();
      }
    })
  },
  cancelBtn:function(){
    wx.navigateBack({
      delta: -1,
    })
  }
  
})