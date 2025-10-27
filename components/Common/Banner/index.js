// components/Common/Banner/index.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    list: { // 属性名
      type: Array,
      value: [],
      observer: function (newVal, oldVal) { }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    current: 0,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    bannerChoose(e){
      let detail = e.currentTarget.dataset.value;
      console.log("detail:",detail);
      switch(detail.openType){
        case 2: {
          //跳到图文链接
          let webUrl = encodeURIComponent(detail.openUrl);
          let params = `?title=${detail.name}&url=${webUrl}`
          wx.navigateTo({
            url: `/pages/webpage/index${params}`,
          })
          break;
        }
        case 3:{
          //跳转到小程序页面
          wx.navigateTo({
            url: detail.openUrl
          });
          break;
        }
        case 4: {
          //跳转到其他小程序
          wx.navigateToMiniProgram({
            appId: detail.appid,
            path: detail.openUrl,
            success(res) {
              // 打开成功
            }
          })
          break;
        }
      }
    },
    swiperChange(e){
      this.setData({
        current: e.detail.current
      })
    }
  }
})
