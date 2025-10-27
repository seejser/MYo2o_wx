// components/common_model/BottomSelectModel/index.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    list: { // 属性名
      type: Object,
      value: {},
      observer: function (newVal, oldVal) {
      }
    },
    title: { // 属性名
      type: String,
      value: '',
      observer: function (newVal, oldVal) {
      }
    },
    selectObject: {
      type: Object,
      value: {},
      observer: function (newVal, oldVal) {
      }
    },
    showStatus: {
      type: Boolean,
      value: false,
      observer: function (newVal, oldVal) {
      }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    num:-1,
    choice:-1,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    toggleSelect(e){
      let index = e.currentTarget.dataset.index;
      let list = this.data.list;
      let item = list[index];
      this.setData({
        selectObject:item,
        num:index,
      })
    },
    selectItem(e){
      let {name,child} = e.currentTarget.dataset;
      this.setData({
        selectArray:[name,child]
      })
    },
    cancel(e){
      let choice = this.data.choice;
      console.log(choice);
      if(choice<0){
        this.setData({
          num:-1
        })
      }
      this.triggerEvent('close')
    },
    makeSure(e){
      let selectObject = this.data.selectObject;
      // console.log(selectObject);
      if(!selectObject.value || selectObject == undefined){
        wx.$toastError("请先"+ this.data.title);
        return false;
      }
      this.setData({
        choice:1
      })
      this.triggerEvent('makesure',this.data.selectObject);
    }
  }
})
