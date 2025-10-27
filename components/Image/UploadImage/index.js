// components/Image/UploadImage/index.js
import Oss from '../../../utils/oss';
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
    uploadImage: async function(e){
      if(this.data.maxCount <= 0){
        wx.$toastError("已达最大数量，无法上传");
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
      this.triggerEvent("uploadSuccess",imageList);
     
    }
  }
})
