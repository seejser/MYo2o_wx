// components/Common/CommonButton/index.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    text: { // 属性名
      type: String,
      value: "",
      observer: function (newVal, oldVal) { }
    },
    color: { // 属性名
      type: String,
      value: "blue",
      observer: function (newVal, oldVal) { }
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

  }
})
