import BaseConfig from '../config/index.js';
console.log("当前的 API URL 是:", BaseConfig.apiUrl);
class MineRequest{

  constructor(){
    this.apiUrl = BaseConfig.apiUrl;
  }
  
  get(params){
    
    let {funUrl,data,success,fail,complete,autoLogin} = params;

    let header = {
      'content-type': 'application/json' // 默认值
    };

    let globalData = getApp().globalData;
    if(globalData.token && globalData.token != undefined){
      header['token'] = globalData.token;
    }
    if(autoLogin == null || autoLogin == undefined){
      autoLogin = 1;  // 是否自动登录 1:表示是 2:表示不是
    }
    wx.request({
      url: `${this.apiUrl}${funUrl}`,
      data: data,
      dataType: 'json',
      enableCache: true,
      header: header,
      method: 'GET',
      timeout: 30000,
      success: (res) => {
        let {code} = res.data;
        if(code == 400001){
          //需要登陆
          if(autoLogin == 1){
            wx.showToast({
              title: '请先登陆',
              icon: 'error',
              duration: 500,
              complete:function(){
                setTimeout(() => {
                  wx.navigateTo({
                    url: '/pages/login/index'
                  })
                },500);
              }
            })
          }
          return false;
        }else if(code == -1){
          if(res.data.msg.indexOf("Error querying database") != -1){
            this.get(params);
            return false;
          }
          
        }
        if(success) success(res.data);
      },
      fail: (res) => {
        if(fail) fail(res);
      },
      complete: (res) => {
        if(complete) complete(res);
      },
    })
  }

  post(params){
    
    let {funUrl,data,success,fail,complete} = params;

    let header = {
      'content-type': 'application/x-www-form-urlencoded' // 默认值
    };

    let globalData = getApp().globalData;
    if(globalData.token && globalData.token != undefined){
      header['token'] = globalData.token;
    }
    
    wx.request({
      url: `${this.apiUrl}${funUrl}`,
      data: data,
      dataType: 'json',
      enableCache: false,
      header: header,
      method: 'POST',
      timeout: 10000,
      success: (res) => {
        let {code} = res.data;
        
        if(code == 400001){
          //需要登陆
          wx.showToast({
            title: '请先登陆',
            icon: 'error',
            duration: 500,
            complete:function(){
              setTimeout(() => {
                wx.navigateTo({
                  url: '/pages/login/index'
                })
              },500);
            }
          })
          return false;
        }else if(code == -1){
          if(res.data.msg.indexOf("Error querying database") != -1){
            this.post(params);
            return false;
          }
        }
        if(success) success(res.data);
      },
      fail: (res) => {
        if(fail) fail(res);
      },
      complete: (res) => {
        if(complete) complete(res);
      },
    })
  }

  downloadFile(params){
    let {funUrl,data,success,fail,complete} = params;

    let header = {
      'content-type': 'application/x-www-form-urlencoded' // 默认值
    };
    let globalData = getApp().globalData;
    if(globalData.token && globalData.token != undefined){
      header['token'] = globalData.token;
    }
    wx.showLoading({
      title: '下载中',
      mask: true
    })
    wx.downloadFile({
      url: `${this.apiUrl}${funUrl}`, 
      header: header,
      timeout: 10000,
      success (res) {
        if (res.statusCode === 200) {
          try{
            let {code} = res.data;
            if(code == 400001){
              //需要登陆
              wx.showToast({
                title: '请先登陆',
                icon: 'error',
                duration: 500,
                complete:function(){
                  setTimeout(() => {
                    wx.navigateTo({
                      url: '/pages/login/index'
                    })
                  },500);
                }
              })
              return false;
            }
            wx.$toast("下载异常");
            return false;
          }catch(e){
            
          }
          let tempFilePath = res.tempFilePath;
          if(success) success(tempFilePath);
        }
      },
      fail: (res) => {
        if(fail) fail(res);
      },
      complete: (res) => {
        wx.hideLoading()
        if(complete) complete(res);
      },
    })
  }

}

export default new MineRequest();