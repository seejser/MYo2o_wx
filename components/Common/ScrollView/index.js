// components/Common/ScrollView/index.js
Component({
  options: {
    multipleSlots: true // 在组件定义时的选项中启用多slot支持
  },
  /**
   * 组件的属性列表
   */
  properties: {
    status: { // 属性名
      type: Boolean,
      value: false,
      observer: function (newVal, oldVal) { 
       // console.log("status_newVal",newVal);
      }
    },
    emptyTip: {
      type: Boolean,
      value:false,
      observer: function (newVal, oldVal) {

        console.log("emptyTip_newVal",newVal);
       }
    },
    noMore: { // 属性名
      type: Boolean,
      value:false,
      observer: function (newVal, oldVal) {

        console.log("noMore_newVal",newVal);
       }
    },
    noMoreText: { // 属性名
      type: String,
      value:'暂无更多',
      observer: function (newVal, oldVal) {

        console.log("noMore_newVal",newVal);
       }
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    refresh:false,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    refresh: function(e){
      this.triggerEvent('refresh');
    },
    resetRefresh:function(){
      this.setData({
        refresh: false
      })
    },
    scrollLower:function(e){
      this.triggerEvent('scrollLower');
    }
  }
})
