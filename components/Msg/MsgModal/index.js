// components/Msg/index.js
import filter from "../../../filter/index";

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    magItem: {
      type:Object,
      value:{},
      observer:function(newVal,oldVal){
        // console.log(newVal);
        this.dateTimeFilter(newVal.create_at)
      }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    dateTime:"12:00"
  },

  /**
   * 组件的方法列表
   */
  methods: {
 // 时间过滤器
    dateTimeFilter(str) {
      this.setData({
        dateTime: filter.dateManyDaysFilter(str)
      })
    },
  }
})
