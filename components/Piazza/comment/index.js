// components/Model/piazza/comment/index.js
import PiazzaAPI from "../../../api/piazza"
Component({
  /**
   * 组件的属性列表
   */
  properties: {

    comVisible: {
      type: Boolean,
      value: false,
      observer: function (newVal, oldVal) {
        //console.log(newVal);
      }
    },
    postId: {
      type: String,
      value: "",
      observer: function (newVal, oldVal) {}
    },
    comList: {
      type: Array,
      value: [],
      observer: function (newVal, oldVal) {
        console.log("评论列表",newVal);
      }
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    comValue: null,
    commentId: null,
    postStatus: false,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    // 添加子评论
    addChildId(e){
      console.log(e);
      this.setData({
        commentId:e.detail.commentId,
        comValue:e.detail.comValue
      })
      console.log(this.data.commentId);
      this.postComments();
    },

    // 发布评论
    postComments() {
      if (this.data.postStatus) return;
      this.setData({
        postStatus: true
      })
      let data = {
        postId: this.data.postId,
        content: this.data.comValue,
      }
      if(this.data.commentId){
        data.commentId = this.data.commentId
      }
      console.log("data>>",data);
      PiazzaAPI.commentCreate({
        data: data,
        success: (res) => {
          console.log("发布成功", res);
          this.triggerEvent('controlComVisible',this.data.postId)
          this.setData({
            comValue:''
          })
        },
        complete: () => {
          this.setData({
            postStatus: false,
          })
        }
      })
    },

    // 添加子评论刷新
    
    // 关闭评论组件
    closeCom() {
      this.triggerEvent("controlComVisible", 0)
    },

    // 双向数据绑定警告
    fn() {
      return;
    }
  }
})