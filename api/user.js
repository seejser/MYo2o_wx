import mineRequest from '../utils/request.js';


const login = (params) => {
  mineRequest.post({
    funUrl: 'user/login',
    data:params.data,
    success: (res) => {
      if(params.success) params.success(res);
    },
    complete: (res) => {
      if(params.complete) params.complete(res);
    }
  })
}
/**
 * 获取用户普通信息
 */
const getUserSimpleInfo = (params) => {
  mineRequest.get({
    funUrl: 'user/getUserSimpleInfo',
    autoLogin:2,
    success: (res) => {
      let {code,msg,data} = res;
      if(code == 0){
        wx.setStorage({
          key:"userInfo",
          data:JSON.stringify(data)
        })
        getApp().globalData.userInfo = data;
        if(params.success) params.success(data);
      }
    },
    complete: (res) => {
      if(params.complete) params.complete(res);
    }
  })
}

const updateUserInfo = (params) => {
  mineRequest.post({
    funUrl: 'user/updateUserInfo',
    data:params.data,
    success: (res) => {
      let {code,msg,data} = res;
      if(code == 0){
        wx.$toastSuccess(msg);
        if(params.success) params.success();
      }
      else{
        wx.$toast(msg);
      }
    },
    complete: (res) => {
      if(params.complete) params.complete(res);
    }
  })
} 



module.exports = {
  login,
  getUserSimpleInfo,
  updateUserInfo
}