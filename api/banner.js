import mineRequest from '../utils/request.js';

const getBannerBelongKey = () => {
  return new Promise(function (resolve, reject) {
    mineRequest.get({
      funUrl: 'banner/getBelongKey',
      success: (res) => {
        let {code,msg,data} = res;
        if(code == 0){
          resolve(data);
        }else{
          resolve(null);
        }
      }
    })
  });
}

const getList = (params) => {
  mineRequest.get({
    funUrl: 'banner/getAllList',
    data: params.data,
    success: (res) => {
      let {code,msg,data} = res;
      if(code == 0){
        if(params.success) params.success(data);
      }
      // else{
      //   wx.$toast(msg);
      // }
    },
    fail: (res) => {
      if(params.fail) params.fail(res);
    },
    complete: () => {
      if(params.complete) params.complete();
    }
  })
}




module.exports = {
  getBannerBelongKey,
  getList,
}