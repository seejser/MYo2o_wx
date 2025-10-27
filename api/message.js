import mineRequest from '../utils/request.js';

/**
 * 获取列表
 */
const getList = (params) => {
  mineRequest.get({
    funUrl: 'message/getList',
    data: params.data,
    success: (res) => {
      let {code,msg,data} = res;
      if(code != 0){
        wx.$toastError(msg);
        return false;
      }
      if(params.success) params.success(data);
    },
    fail: (res) => {
      if(params.fail) params.fail(res);
    },
    complete: () => {
      if(params.complete) params.complete();
    }
  })
}


const getUnReadCount = (params) => {
  mineRequest.get({
    funUrl: 'message/getUserUnReadCount',
    success: (res) => {
      let {code,msg,data} = res;
      if(code != 0){
        return false;
      }else{
        if(params.success) params.success(data);
      }
    },
    fail: (res) => {
      wx.$toastError("系统异常");
    },
    complete: () => {
      if(params.complete) params.complete();
    }
  })
}


module.exports = {
  getList,
  getUnReadCount,
}