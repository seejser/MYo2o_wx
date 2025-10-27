import mineRequest from '../utils/request.js';

// 帖子列表
const getList = (params) => {
  console.log(params.data);
  mineRequest.get({
    funUrl: 'post/getList',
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

// 发布帖子
const create = (params) => {
  console.log(params);
  mineRequest.post({
    funUrl: 'post/create',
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

// 帖子点赞
const like = (params) => {
  console.log(params.data);
  mineRequest.post({
    funUrl: 'post/like',
    data:params.data,
    success: (res) => {
      let {code,msg,data} = res;
      console.log(res);
      if(code != 0){
        wx.$toastError(msg);
        return false;
      }
      // wx.$toastSuccess(msg);
      if(params.success) params.success(data);
    },
    complete: (res) => {
      if(params.complete) params.complete(res);
    }
  })
}

// 添加评论
const commentCreate = (params) => {
  console.log(params);
  mineRequest.post({
    funUrl: 'post_comment/create',
    data:params.data,
    success: (res) => {
      let {code,msg,data} = res;
      console.log(res);
      if(code != 0){
        wx.$toastError(msg);
        return false;
      }
      // wx.$toastSuccess(msg);
      if(params.success) params.success(data);
    },
    complete: (res) => {
      if(params.complete) params.complete(res);
    }
  })
}

// 帖子评论列表
const getCommentList = (params) => {
  console.log(params.data);
  mineRequest.get({
    funUrl: 'post_comment/getList',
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


module.exports= {
  getList,
  create,
  like,
  getCommentList,
  commentCreate
}