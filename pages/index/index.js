// index.js
Page({
  data: {
    tabIndex: 0,
    navHeight: 64,
    contentHeight: 10000,
    tabbarHeight: 0,
    tabList: [{
      name: '首页',
      nav_name: '信息发布平台',
      initStatus: false,
      common_icon: '/res/images/nav_icon/home_icon.png',
      active_icon: '/res/images/nav_icon/home_active_icon.png',
      main_btn: false,
    },
    // {
    //   name: '广场',
    //   nav_name: '广场',
    //   initStatus: false,
    //   common_icon: '/res/images/nav_icon/piazza_icon.png',
    //   active_icon: '/res/images/nav_icon/piazza_active_icon.png',
    //   main_btn: false,
    // },
    {
      name: '分类',
      nav_name: '分类',
      initStatus: false,
      common_icon: '/res/images/nav_icon/piazza_icon.png',
      active_icon: '/res/images/nav_icon/piazza_active_icon.png',
      main_btn: false,
    },
    {
      name: '提交需求',
      initStatus: false,
      main_btn: true,
      common_icon: '/res/images/nav_icon/publish_icon.png',
      page: "/pages/requirement/index"
    },
    {
      name: '消息',
      nav_name: '消息',
      initStatus: false,
      common_icon: '/res/images/nav_icon/msg_icon.png',
      active_icon: '/res/images/nav_icon/msg_active_icon.png',
      main_btn: false,
    },
    {
      name: '我的',
      nav_name: '',
      initStatus: false,
      common_icon: '/res/images/nav_icon/mine_icon.png',
      active_icon: '/res/images/nav_icon/mine_active_icon.png',
      main_btn: false,
    },
    ],
    shareFriendStatus: false,
    initShow: false,
    showInitOut: false,
    initStatus: false,
    shareParmas: {
      title: "分享小程序",
      path: "/pages/index/index",
      imageUrl: "/res/images/logo.png"
    }
  },
  tabChange: function (e) {
    this.setData({
      tabIndex: e.detail.tabIndex
    });
    this.initTab(e.detail.tabIndex);
  },
  initTab(tab) {
    var tabName = "";
    switch (tab) {
      case 0: {
        if (!this.data.tabList[this.data.tabIndex].initStatus) {
          tabName = "#homeComp";
        }
        break;
      }
      case 1: {
        // if (!this.data.tabList[this.data.tabIndex].initStatus) {
        //   tabName = "#piazzaComp";
        // }
        // break;
        // 分类页 → 跳转到 pages/transaction/index
        wx.redirectTo({
          url: '/pages/transaction/index'
        });
        return; // 阻止继续执行后续代码
      }
      case 3: {
        if (!this.data.tabList[this.data.tabIndex].initStatus) {
          tabName = "#msgComp";
        }
        break;
      }
      case 4: {
        if (!this.data.tabList[this.data.tabIndex].initStatus) {
          tabName = "#mineComp";
        }
        break;
      }
    }
    if (tabName != '') {
      this.selectComponent(tabName).init();
      var tabList = this.data.tabList;
      tabList[this.data.tabIndex].initStatus = true;
      this.setData({
        tabList: tabList,
      });
    }
  },
  init: function () {
    this.setData({
      navHeight: getApp().globalData.navHeight,
      contentHeight: getApp().globalData.contentHeight,
      tabbarHeight: getApp().globalData.tabbarHeight
    });
    this.initTab(this.data.tabIndex);
  },

  gotoPiazza(e) {
    console.log("跳转", e.detail);
    let tabIndex = e.detail;
    if (tabIndex && tabIndex != undefined) {
      this.setData({
        tabIndex
      })
      this.initTab(e.detail);
    }

  },

  // 分享
  clickShare(e) {
    let params = e.detail;
    // console.log("主页",params);
    let shareParmas = {
      title: params.title,
      path: params.path,
    }
    if (params.imageUrl && params.imageUrl != undefined) {
      shareParmas.imageUrl = params.imageUrl;
    }
    console.log("传过来的>>", shareParmas);
    this.setData({
      shareParmas
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
    if (options && options.tabIndex != undefined && options.tabIndex != null) {
      this.setData({
        tabIndex: parseInt(options.tabIndex)
      });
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
  onShareAppMessage: function (e) {
    let shareParmas = this.data.shareParmas;
    console.log("触发分享", e);
    setTimeout(() => {
      let shareParmas = {
        title: "分享小程序",
        path: "/pages/index/index",
        imageUrl: "/res/images/logo.png"
      }
      this.setData({
        shareParmas
      })
      console.log("结束");
    }, 2000);
    return {
      title: shareParmas.title,
      path: shareParmas.path,
      imageUrl: shareParmas.imageUrl,
    }
  },
  onShareTimeline: function () {

  },

})