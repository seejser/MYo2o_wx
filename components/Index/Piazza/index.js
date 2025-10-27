// components/Index/Piazza/index.js
import PiazzaAPI from '../../../api/piazza.js';
const storageManager = require("../../../utils/storage-manager");
Component({
  pageLifetimes: {
    show: function () {
      // 页面被展示
      if (!this.data.mainShow) {
        this.checkRefresh();
      }
    },
    hide: function () {
      // 页面被隐藏
    },
    resize: function (size) {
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
      observer: function (newVal, oldVal) {}
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    contentHeight: 10000,
    navHeight: 0,
    postList: null,
    page: 1,
    limit: 10,
    searchKey: "",
    noMore: false,
    getStatus: false,
    total: 0, //总数

    comVisible: false,
    comPage: 1,
    comLimit: 10,
    comList: null,
    postId: null,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    init: function () {
      console.log("广场页面初始化");
      this.setData({
        navHeight: getApp().globalData.navHeight,
        contentHeight: getApp().globalData.contentHeight,
        tabbarHeight: getApp().globalData.tabbarHeight
      });
      this.initPage();
    },
    initPage() {
      this.getList();
    },
    checkRefresh() {
      storageManager.get("noticeRefresh").then((res) => {
        if (res) {
          this.getList();
          this.setData({
            comVisible: false,
          })
          storageManager.set("noticeRefresh", 0)
        }
      });
    },
    resetList() {
      this.setData({
        page: 1,
        limit: 10,
        getStatus: false,
        noMore: false,
      });
      this.getList();
    },
    // 获取帖子，searchKey为搜索内容
    getList() {
      if (this.data.getStatus) return;
      this.setData({
        getStatus: true
      })
      let params = {
        page: this.data.page,
        limit: this.data.limit,
        searchKey: this.data.searchKey
      }
      PiazzaAPI.getList({
        data: params,
        success: (res) => {
          console.log("帖子列表》", res);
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
            postList: list,
            total: res.total,
            searchKey: ''
          });
        },
        complete: () => {
          this.setData({
            getStatus: false
          });
          try {
            this.selectComponent("#ScollView").resetRefresh();
          } catch (e) {}
        }
      })
    },

    // 下拉刷新
    refresh() {
      this.resetList();
    },
    // 触底加载
    scrollLower() {
      if (this.data.postList.length == this.data.total) {
        this.setData({
          noMore: true
        })
        return;
      }
      this.data.page += 1;
      this.getList();
    },

    // 控制评论弹窗
    controlComVisible(e) {
      console.log(e.detail);

      let flow = false;
      if (e.detail == 0) {
        flow = false
      } else {
        flow = true
      }
      this.setData({
        comVisible: flow,
        postId: e.detail
      })
      if (flow && this.data.postId != 0) {
        return this.getCommentList();
      }
    },
    // 获取评论列表
    getCommentList() {
      if (this.data.getStatus) return;
      this.setData({
        getStatus: true
      })
      let data = {
        page: this.data.comPage,
        limit: this.data.comLimit,
        postId: this.data.postId
      };
      PiazzaAPI.getCommentList({
        data: data,
        success: (res) => {
          console.log("评论》", res);
          this.setData({
            comList: res.list
          })
        },
        complete: () => {
          this.setData({
            getStatus: false
          })
        }
      })
    },

    // 跳转发帖页
    gotoPostPage() {
      // 登陆验证
      var userInfo = wx.getStorageSync('userInfo');
      if (!userInfo || userInfo == undefined) {
        console.log(1);
        wx.$toastError("请先登陆");
        setTimeout(() => {
          wx.navigateTo({
            url: '/pages/login/index'
          })
        }, 500);
        return;
      }
      wx.navigateTo({
        url: "/pages/piazza/publish/index",
      })
    },

    // 分享
    clickShare(e){
      // console.log("广场",e.detail);
      let params = e.detail;
        this.triggerEvent('clickShare',params)
    },

    // 双向数据绑定会警告
    fn() {
      return;
    },

  },
})
