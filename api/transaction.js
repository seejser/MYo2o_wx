import mineRequest from '../utils/request.js';

// 业务列表
const getList = (params) => {
  console.log(params.data);
  mineRequest.get({
    funUrl: 'transaction/getList',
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

// 业务详情
const getDetail = (params) => {
  //console.log(params.data);
  mineRequest.get({
    funUrl: 'transaction/getDetail',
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

// 提交需求
const create = (params) => {
  console.log(params);
  mineRequest.post({
    funUrl: 'requirement/create',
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



module.exports= {
  getList,
  getDetail,
  create,
}