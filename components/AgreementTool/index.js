// components/AgreementTool/index.js
import {
  INFO_STYLE_KEY
} from "../../utils/const";
import InfoAPI from "../../api/info.js";
Component({
  /**
   * 组件的属性列表
   */
  properties: {

  },
  lifetimes: {
    created: function () {
      console.log("创建");
    },
    attached: async function () {
      console.log("进入");
      // 在组件实例进入页面节点树时执行
    },
    detached: function () {
      console.log("移除")
      // 在组件实例被从页面节点树移除时执行
    },
  },
  /**
   * 组件的初始数据
   */
  data: {
    infoTypeKey:INFO_STYLE_KEY,
    getInfoStatus:false,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    async getInfo(style){
      return new Promise((resolve,rejust) => {
        if(this.data.getInfoStatus) resolve(null);
        this.setData({
          getInfoStatus:true
        })
        InfoAPI.getInfo({
          data:{style},
          success:(res) => {
            resolve(res)
          },
          fail: (res) =>{
            resolve(null);
          },
          complete:() => {
            this.setData({
              getInfoStatus:false
            })
          }
        })
      });
    },
    async gotoPrivacy(){
      if(!this.data.infoStyleKey){
        return;
      }
      let info = await this.getInfo(this.data.infoStyleKey.privacy_agreement);
      if(!info){
        return;
      }
      let title = "用户隐私政策";
      wx.navigateTo({
        url: `/pages/rich_page/index?content=${encodeURIComponent(info.content)}&title=${title}`,
      })
    },
    async gotoAgreement(){
      if(!this.data.infoStyleKey){
        return;
      }
      let info = await this.getInfo(this.data.infoStyleKey.user_agreement);
      if(!info){
        return;
      }
      let title = "用户服务协议";
      wx.navigateTo({
        url: `/pages/rich_page/index?content=${encodeURIComponent(info.content)}&title=${title}`,
      })
    },
    agreementChange(e){
      let {value} = e.detail;
      if(value.length > 0){
        this.triggerEvent("agreementChange",true);
        return;
      }
      this.triggerEvent("agreementChange",false);
    },
  }
})
