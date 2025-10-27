// components/Model/piazza/commentModel/index.js
import filter from "../../../filter/index";
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    comItem: {
      type: Object,
      value: {},
      observer: function (newVal, oldVal) {
        console.log("子评论",newVal);
        this.dateTimeFilter(newVal.create_at);
        this.setData({
          commentId:newVal._id,
          childData:newVal.childComment.list[0],
        })
      }
    },
    postId: {
      type: String,
      value: "",
      observer: function (newVal, oldVal) {}
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    dateTime: null,
    childStatus:false,

    comValue: null,
    commentId:null,
    childData:null,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    // 时间过滤器
    dateTimeFilter(str) {
      this.setData({
        dateTime: filter.dateTimeFilter(str)
      })
    },
    child(){
      this.setData({
        childStatus:true,
      })
    },

    delPost(e){
      console.log(e);
      console.log("删除",this.data.comItem);
      let userInfo = JSON.parse(wx.getStorageSync('userInfo'));
      console.log("userInfo",userInfo);
    },
    outInput(){
      this.setData({
        childStatus:false,
      })
    },

    // 添加子评论
    addChildId() {
      let data = {
        comValue: this.data.comValue,
        commentId: this.data.commentId,
      }
      this.triggerEvent('addChildId', data)
      this.setData({
        comValue:''
      })
    },

     // 双向数据绑定警告
     fn() {
      return;
    }


  }
})
