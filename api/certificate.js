import mineRequest from '../utils/request.js';

// 获取证件列表
const getList = (params) => {
  mineRequest.get({
    funUrl: 'certificate/getList',
    success: (res) => {
      let {code, msg, data} = res;
      if (code != 0) {
        wx.$toastError(msg);
        return false;
      }
      // wx.$toastSuccess(msg);
      if (params.success) params.success(data);
    },
    fail: (res) => {
      if (params.fail) params.fail(res);
    },
    complete: () => {
      if (params.complete) params.complete();
    }
  })
}

// 添加证件
const create = (params) => {
  console.log(params);
  mineRequest.post({
    funUrl: 'certificate/create',
    data:params.data,
    success: (res) => {
      let {code,msg,data} = res;
      if(code != 0){
        wx.$toastError(msg);
        return false;
      }
      wx.$toastSuccess(msg);
      if(params.success) params.success();
    },
    complete: (res) => {
      if(params.complete) params.complete(res);
    }
  })
}
// 更新
const update = (params) => {
  console.log(params);
  mineRequest.post({
    funUrl: 'certificate/update',
    data:params.data,
    success: (res) => {
      let {code,msg,data} = res;
      if(code != 0){
        wx.$toastError(msg);
        return false;
      }
      wx.$toastSuccess(msg);
      if(params.success) params.success();
    },
    complete: (res) => {
      if(params.complete) params.complete(res);
    }
  })
}

// 删除
const certificateDelete = (params) => {
  console.log(params);
  mineRequest.post({
    funUrl: 'certificate/delete',
    data:params.data,
    success: (res) => {
      let {code,msg,data} = res;
      if(code != 0){
        wx.$toastError(msg);
        return false;
      }
      wx.$toastSuccess(msg);
      if(params.success) params.success();
    },
    complete: (res) => {
      if(params.complete) params.complete(res);
    }
  })
}



module.exports = {
  getList,
  create,
  update,
  certificateDelete,
}