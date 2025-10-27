// components/Image/ImageListUpload/index.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    maxCount: { // 属性名
      type: Number,
      value: 9,
      observer: function (newVal, oldVal) {
        console.log(newVal);
      }
    },
    list: {   // 属性名
      type: Array,
      value: [],
      observer: function (newVal, oldVal) {
        if(newVal){
          this.initCount();
        }
      }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    picMaxCount:0,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    initCount(){
      let count = this.data.list.length;
      this.setData({
        picMaxCount: this.data.maxCount - count
      })
      console.log("picMaxCount:",this.data.picMaxCount);
    },
    picUploadSuccess(e){
      let imageList = e.detail;
      let list = this.data.list;
      list = list.concat(imageList);
      this.setData({
        list,
      })
      this.triggerEvent("picChange",list);
    },
    deletePic(e){
      let {index} = e.currentTarget.dataset;
      if(index >= 0 && index < this.data.list.length){
        let list = this.data.list;
        let count = this.data.list.length - 1;
        console.log("删除",count,this.data.list.length);
        list.splice(index,1);
        this.setData({
          list,
          picMaxCount: this.data.maxCount - count
        })
        this.triggerEvent("picChange",list);
      }
    },
    previewImage(e){
      let {url} = e.currentTarget.dataset;
      wx.previewImage({
        current: url, // 当前显示图片的http链接
        urls: this.data.list // 需要预览的图片http链接列表
      })
    },
  }
})
