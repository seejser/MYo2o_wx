// components/Index/Piazza/piazzaModel/index.js
import filter from "../../../filter/index";
import PiazzaAPI from "../../../api/piazza"
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    item: {
      type: Object,
      value: {},
      observer: function (newVal, oldVal) {
        // console.log(newVal);
        // console.log(newVal.create_at);
        this.dateTimeFilter(newVal.create_at)
        this.setData({
          likeStatus: newVal.likeStatus,
          likeNum: newVal.likeNum,
          postId: newVal._id,
        })
      }
    }
  },
  /**
   * 组件的初始数据
   */
  data: {
    operationList: [{
        pic: "/res/images/square/good1.png",
        name: 'good',
      },
      {
        pic: "/res/images/square/comment_icon.png",
        name: 'comment',
      },
      {
        pic: "/res/images/square/share_icon.png",
        name: 'share',
      },
    ],
    dateTime: null,
    getStatus: false,
    postId: '', // 帖子id

    likeStatus: false, // 点赞状态
    likeNum: 0, // 点赞数量

    comPage: 1, // 评论页码
    comLimit: 10, // 评论页数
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
    // 点赞
    clickLike() {
      let id = this.data.postId;
      PiazzaAPI.like({
        data: { id },
        success: (res) => {
          console.log("点赞", res);
          let likeNum = this.data.likeNum;
          if (res.status == 1) {
            likeNum += 1;
          } else {
            likeNum -= 1;
          }
          this.setData({
            likeStatus: res.status == 1 ? true : false,
            likeNum: likeNum
          })
        }
      })
    },

    // 查看评论
    viewComment: function () {
      this.triggerEvent('controlComVisible', this.data.postId);
    },

    // 分享
    clickShare(){
      console.log( this.data.item);
      let params = {
        title:"广场帖子",
        path:"/pages/index/index?tabIndex=1",
        imageUrl: this.data.item.pics[0]
      }
      this.triggerEvent("clickShare",params)
    },

  }
})