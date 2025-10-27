// components/Common/InputSearch/index.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    placeholder: { // 属性名
      type: String,
      value: "请输入要搜索的内容",
      observer: function (newVal, oldVal) { }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    search: '',
  },

  /**
   * 组件的方法列表
   */
  methods: {
    bindKeyInput(e){
      let value = e.detail.value;
      this.setData({
        search:value
      })
      this.triggerEvent("inputChange",value);
    },
    clearSearch(){
      this.setData({
        search:""
      })
      this.triggerEvent("inputChange","");
    },
    search(){
      this.triggerEvent("search");
    }
  }
})
