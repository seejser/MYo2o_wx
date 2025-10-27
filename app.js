// app.js
const {STORE_MAP} = require("./utils/store");
App({
  onLaunch() {
    // 获取屏幕高度
    wx.getSystemInfo({
      success: (res) => {
        console.log(res);
        this.globalData.statusBarHeight = res.statusBarHeight;
        this.globalData.navHeight = this.globalData.statusBarHeight + 44;
        this.globalData.tabbarHeight = res.screenHeight - res.safeArea.bottom;
        let contentDeleteHeight = 44;
        if(this.globalData.tabbarHeight > 0){
          this.globalData.tabbarHeight += 2;
          contentDeleteHeight = this.globalData.tabbarHeight + 10
        }
        //  /(this.globalData.tabbarHeight > 0 ? this.globalData.tabbarHeight : 44);
        console.log("tabbarHeight:",this.globalData.tabbarHeight);
        console.log("contentDeleteHeight:",contentDeleteHeight);
        this.globalData.contentHeight = res.safeArea.height - contentDeleteHeight + 1;
        // 胶囊按钮位置信息
        const menuButtonInfo = wx.getMenuButtonBoundingClientRect();
        // console.log("menuButtonInfo:",menuButtonInfo);
        this.globalData.menuButtonLeft = menuButtonInfo.left;
      }
    })

    try {
      var userInfo = wx.getStorageSync('userInfo')
      if (userInfo) {
        this.globalData.userInfo = JSON.parse(userInfo);
      }
      var token = wx.getStorageSync('token')
      if (token) {
        this.globalData.token = token;
      }
    } catch (e) {
    }
    this.initStorageData();
  },
  globalData: {
    userInfo: null,
    token:null,
    statusBarHeight: 20,  //状态栏高度
    navHeight: 64,    //
    contentHeight: 100,  //   内容高度
    tabbarHeight:0,
    menuButtonLeft:0,
  },
  initStorageData(){
    for (let key in STORE_MAP){
      try {
        wx.removeStorageSync(STORE_MAP[key]);
      } catch (e) {
        console.log("e:",e);
      }
    }
  }
})
wx.$toast = function(title){
  wx.showToast({
    title: title,
    duration: 2000,
    icon: 'none'
  })
}
wx.$toastError = function(title){
  wx.showToast({
    title: title,
    duration: 1000,
    icon: 'error'
  })
}

wx.$toastSuccess = function(title){
  wx.showToast({
    title: title,
    duration: 1000,
    icon: 'success'
  })
}


