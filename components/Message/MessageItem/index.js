// components/Message/MessageItem/index.js
import {dateFilter} from "../../../filter/index";
import {
  MESSAGE_STYLE_MAP,
  MESSAGE_STYLE_KEY,
} from "../../../utils/const";
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    item: { // 属性名
      type: Object,
      value: {},
      observer: function (newVal, oldVal) {
        if(newVal){
          this.setData({
            date: dateFilter(newVal.create_at)
          })
        }
      }
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    MESSAGE_STYLE_MAP,
    date: '',
  },

  /**
   * 组件的方法列表
   */
  methods: {
    gotoDetail(){
      let item = this.data.item;
      switch(item.style){
        case MESSAGE_STYLE_KEY.postComment:{
              wx.navigateTo({
                url: `/pages/community/detail/index?id=${item.refer_id}`,
              })
              break;
            }
        case MESSAGE_STYLE_KEY.commentReback:{
              wx.navigateTo({
                url: `/pages/community/detail/index?id=${item.refer_id}`,
              })
              break;
            }
        case MESSAGE_STYLE_KEY.orderUnPay:{
          //订单未支付
          wx.navigateTo({
            url: `/pages/order/detail/index?id=${item.refer_id}`,
          })
          break;
        }
        case MESSAGE_STYLE_KEY.orderShipped:{
            //订单已发货
              wx.navigateTo({
                url: `/pages/order/detail/index?id=${item.refer_id}`,
              })
              break;
        }
      }
    }
  }
})
