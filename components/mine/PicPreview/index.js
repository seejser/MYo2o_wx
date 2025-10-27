// components/mine/PicPreview/index.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    picList: { // 属性名
      type: Array,
      value: [],
      observer: function (newVal, oldVal) {
        // console.log("newVal",newVal);
        this.setData({
          picTotal:newVal.length
        })
      }
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    picTotal:-1
  },

  /**
   * 组件的方法列表
   */
  methods: {
    previewImage(e){
      let {url} = e.currentTarget.dataset;
      wx.previewImage({
        current: url, // 当前显示图片的http链接
        urls: this.data.picList // 需要预览的图片http链接列表
      })
    },
  }
})
