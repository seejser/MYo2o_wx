// components/Index/Home/index.js
import BannerAPI from '../../../api/banner.js';
import {
  BANNER_BELONG_KEY,
  TRANSACTION_TAG_KEY
} from "../../../utils/const";
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    mainShow: { // 属性名
      type: Boolean,
      value: false,
      observer: function (newVal, oldVal) {
        console.log(newVal);
        if (!newVal) {

        }
      }
    },
    contentHeight: { // 属性名
      type: String,
      value: false,
      observer: function (newVal, oldVal) {
        //console.log("contentHeight:",newVal);

      }
    },
    navHeight: { // 属性名
      type: String,
      value: false,
      observer: function (newVal, oldVal) {

      }
    },
  },

  pageLifetimes: {
    // 组件所在页面的生命周期函数
    show: function () {
      console.log("首页显示");
      this.setData({

      })
    },
    hide: function () {
      console.log("首页隐藏")
    },
    resize: function () {},
  },

  /**
   * 组件的初始数据
   */
  data: {
    bannerList: [],
    coreList: [{
        pic: "/res/images/home/workPermit.png",
        text: "工签服务",
        page: "/pages/transaction/index?tag=" + TRANSACTION_TAG_KEY.WorkPermitService
      },
      {
        pic: "/res/images/home/Chinese.png",
        text: "华人社区",
        piazza: true,
      },
      {
        pic: "/res/images/home/IT.png",
        text: "IT服务",
        page: "/pages/transaction/index?tag=" + TRANSACTION_TAG_KEY.ITServices
      },
      {
        pic: "/res/images/home/labour.png",
        text: "劳务招聘",
        page: "/pages/transaction/index?tag=" + TRANSACTION_TAG_KEY.LabourRecruitment
      },
      {
        pic: "/res/images/home/submissions.png",
        text: "提交资料",
        page: "/pages/mine/certificate/index"
      },
    ],
    coreBusinessList: [{
        pic: "/res/images/home/certificateHandling.png",
        title: "证件办理",
        text1: "服务一站式",
        text2: "办证更轻松",
        page: "/pages/transaction/index?tag=" + TRANSACTION_TAG_KEY.WorkPermitService,
        titleC:"#414f70",
        textC:"#8B95AF"
      },
      {
        pic: "/res/images/home/diplomaticService.png",
        title: "外交服务",
        text1: "无论走到哪里",
        text2: "祖国与你同行",
        page: "/pages/transaction/index?tag=" + TRANSACTION_TAG_KEY.DiplomaticService,
        titleC:"#396459",
        textC:"#7FA89F"
      },
    ],
    serviceList: [{
        pic: "/res/images/home/taxDeclaration.png",
        text: "企业报税",
        page: "/pages/transaction/index?tag=" + TRANSACTION_TAG_KEY.BusinessRegistration
      },
      {
        pic: "/res/images/home/handle.png",
        text: "企业办理",
        page: "/pages/transaction/index?tag=" + TRANSACTION_TAG_KEY.BusinessRegistration
      },
      {
        pic: "/res/images/home/laborDispatch.png",
        text: "劳务派遣",
        page: "/pages/transaction/index?tag=" + TRANSACTION_TAG_KEY.LabourRecruitment
      },
      {
        pic: "/res/images/home/logistics.png",
        text: "物流服务",
        page: "/pages/transaction/index?tag=" + TRANSACTION_TAG_KEY.LogisticsServices
      },

    ],
  },

  /**
   * 组件的方法列表
   */
  methods: {
    init: function () {
      console.log("首页初始化");
      this.initPage();
    },
    initPage() {
      this.getBannerList();
    },
    getBannerList() {
      BannerAPI.getList({
        data: {
          belong: BANNER_BELONG_KEY.home
        },
        success: (res) => {
          this.setData({
            bannerList: res
          })
        }
      })
    },
    gotoPage(e) {
      console.log(e);

      let item = e.currentTarget.dataset.item;
      if (item.piazza && item.piazza != undefined) {
        console.log(321);
        this.triggerEvent("gotoPiazza", 1)
        return;
      }
      console.log(item);
      if (item.page && item.page != undefined) {
        console.log(item.page);
        wx.navigateTo({
          url: item.page,
        })
        return;
      }
    },

    handleContact(e) {
      console.log("客服", e);
    }
  },
})