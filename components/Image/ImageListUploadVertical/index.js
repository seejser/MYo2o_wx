// components/Image/ImageListUploadVertical/index.js
import Oss from '../../../utils/oss';

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    maxCount: { // 属性名
      type: Number,
      value: 8,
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
      // console.log("picMaxCount:",this.data.picMaxCount);
    },
    
    deletePic(e){
      let {index} = e.currentTarget.dataset;
      if(index >= 0 && index < this.data.list.length){
        let list = this.data.list;
        let count = this.data.list.length - 1;
        // console.log("删除",count,this.data.list.length);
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

    uploadImage: async function(e){
      console.log(this.data.maxCount);
      if(this.data.picMaxCount <= 0){
        wx.$toastError("已达最大数量");
        return false;
      }
      let params = {
        maxCount: this.data.maxCount,
      }
      let response = await Oss.chooseImageAndUpload(params);
      console.log("response",response);
      if(response.code == -1){
        wx.$toastError(response.msg);
        return false;
      }
      wx.$toastSuccess(response.msg);
      let imageList = response.data;
      let list = this.data.list;
      list = list.concat(imageList);
      this.setData({
        list,
      })
      this.triggerEvent("picChange",list);
     
    }
  }
})
