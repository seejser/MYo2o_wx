// components/FooterNav/index.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    tabIndex: { // 属性名
      type: Number,
      value: 0,
      observer: function (newVal, oldVal) { }
    },
    tabList: { // 属性名
      type: Array,
      value: [],
      observer: function (newVal, oldVal) { }
    },
    tabbarHeight:{
      type: Number,
      value: 0,
      observer: function (newVal, oldVal) { }
    }
  },

  lifetimes: {
    created: function () {
      console.log("创建");
    },
    attached: function () {
      console.log("进入");
      // 在组件实例进入页面节点树时执行
    },
    detached: function () {
      console.log("移除")
      // 在组件实例被从页面节点树移除时执行
    },
  },
  pageLifetimes: {
    show: function () {
      // 页面被展示
      console.log("展示");
    },
    hide: function () {
      // 页面被隐藏
      console.log("隐藏");
    },
    resize: function (size) {
      // 页面尺寸变化
      console.log("尺寸变化");
    }
  },
  /**
   * 组件的初始数据
   */
  data: {
  },

  /**
   * 组件的方法列表
   */
  methods: {
    //tab点击切换
    tabChange: function (e) {
      let index = parseInt(e.currentTarget.dataset.tab);
      if (index != this.data.tabIndex) {
        let tab = this.data.tabList[index];
        if(tab.main_btn){
          wx.navigateTo({
            url: tab.page,
          })
          return;
        }
        this.setData({
          tabIndex: index
        });
        var myEventDetail = { 'tabIndex': index } // detail对象，提供给事件监听函数
        var myEventOption = {} // 触发事件的选项
        this.triggerEvent('tabChange', myEventDetail, myEventOption);
      }
    }
  }
})
