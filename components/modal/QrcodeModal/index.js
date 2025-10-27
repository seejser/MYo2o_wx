// components/modal/QrcodeModal/index.js
Component({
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
    qrcodeUrl: {
      type: String,
      value: "",
      observer: function (newVal, oldVal) {
        //console.log(newVal);
      }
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
    closeModal(){
      this.triggerEvent("close");
    }
  }
})
