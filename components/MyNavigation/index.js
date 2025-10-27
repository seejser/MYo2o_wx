// components/MyNavigation/index.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    titleName: { // 属性名
      type: String,
      value: '',
      observer: function (newVal, oldVal) {
        // console.log("newVal:",newVal);
        if(newVal){
        }
       }
    },
    showBack:{
      type:Boolean,
      value:false,
      observer: function (newVal, oldVal) { }
    },
    titleNameColor: { // 属性名
      type: String,
      value: '#333',
      observer: function (newVal, oldVal) { }
    },
    returnBackStyle: { // 属性名
      type: String,
      value: 'black',  //light 白色  black  黑色
      observer: function (newVal, oldVal) { }
    },
    returnBackSelf: {
      type: Boolean,
      value: true,
      observer: function (newVal, oldVal) { }
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    statusBarHeight: 100,
  },
  attached: function () {
    this.setData({
      statusBarHeight: getApp().globalData.statusBarHeight,
      tabbarHeight: getApp().globalData.tabbarHeight
    })
  },
  /**
   * 组件的方法列表
   */
  methods: {
    returnBack:function(e){
      if (this.data.returnBackSelf){
        let pages = getCurrentPages();
        if(pages.length > 1){
          wx.navigateBack({
            delta: 1
          })
        }else{
          wx.reLaunch({
            url: '/pages/index/index',
          })
        }
      }else{
        this.triggerEvent('returnBack', e, '');
      }   
    },
  }
})