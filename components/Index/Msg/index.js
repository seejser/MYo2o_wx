// components/Index/Msg/index.js
import MsgAPI from "../../../api/msg"
Component({
  pageLifetimes: {
    show: function() {
      // 页面被展示
      if(!this.data.mainShow){
        
      }
      
    },
    hide: function() {
      // 页面被隐藏
    },
    resize: function(size) {
      // 页面尺寸变化
    }
  },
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
    contentHeight: { // 属性名
      type: String,
      value: false,
      observer: function (newVal, oldVal) {
      }
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    page:1,
    limit:10,
    msgList:null,
    total:null,

    noMore: false,  
    getStatus: false, 
    contentHeight:10000,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    init: function () {
      console.log("消息页面初始化");
      this.setData({
        navHeight: getApp().globalData.navHeight,
        contentHeight: getApp().globalData.contentHeight,
        tabbarHeight: getApp().globalData.tabbarHeight
      });
      this.initPage();
    },
    initPage(){
      this.getList();
    },

    resetList() {
      this.setData({
        page: 1,
        limit: 10,
        getStatus: false,
        noMore: false,
      });
      this.getList();
    },
    // 获取消息列表
    getList(){
      if(this.data.getStatus) return;
      this.setData({
        getStatus:true
      })
      let params = {
        page:this.data.page,
        limit:this.data.limit
      }
      MsgAPI.getList({
        data : params,
        success:(res)=>{
          console.log("消息列表》",res);
          let list = res.list;
          if(!list || list.length <= 0){
            this.setData({
              noMore: true
            })
          }
          if(this.data.page != 1){
            list = this.data.msgList.concat(list);
          }
          this.setData({
            msgList: list,
            total: res.total,
          })
        },
        complete: () =>{
          this.setData({
            getStatus:false
          });
          try{
            this.selectComponent("#ScollView").resetRefresh();
          }catch(e){}
        }
        
      })
    },

     // 下拉刷新
     refresh() {
      this.resetList();
      
    },
    // 触底加载
    scrollLower() {
      console.log("触底");
      console.log(this.data.msgList.length ,this.data.total);
      if (this.data.msgList.length == this.data.total) {
        this.setData({
          noMore: true
        })
        return;
      }
      console.log(123);
      this.data.page += 1;
      this.getList();
    },

  }
})
