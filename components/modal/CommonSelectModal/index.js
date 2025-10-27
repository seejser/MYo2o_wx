// components/modal/CommonSelectModal/index.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    value: {
      type: Number,
      value: 0,
      observer: function (newVal, oldVal) {
        console.log("newVal:",newVal);
        if(newVal){
          this.initSelectIndex();
        }
      }
    },
    showStatus: {
      type: Boolean,
      value: false,
      observer: function (newVal, oldVal) {
      }
    },
    list: {
      type: Array,
      value: [],
      observer: function (newVal, oldVal) {
      }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    list:[],
    index:[0],
  },

  /**
   * 组件的方法列表
   */
  methods: {
    initSelectIndex(){
      let list = this.data.list;
      for(let i = 0, l = list.length; i < l; i++){
        if(list[i].value == this.data.value){
          this.setData({
            index: [i]
          })
          this.triggerEvent("makesure",list[i]);
          i = l;
        }
      }
    },
    bindChange(e){
      let {value} = e.detail;
      this.setData({
        index: value
      })

    },
    cancel(e){
      this.triggerEvent('close')
    },
    makeSure(e){
      let index = this.data.index[0];
      let list = this.data.list;
      if(index >= 0 && index < list.length){
        let item = list[index];
        this.triggerEvent('makesure',item);
      }
    }
  }
})
