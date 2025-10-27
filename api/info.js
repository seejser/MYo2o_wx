import mineRequest from '../utils/request.js';

const getInfo = (params) => {
  mineRequest.get({
    funUrl: 'info/getInfo',
    data: params.data,
    success: (res) => {
      let {code,msg,data} = res;
      if(code == 0){
        if(params.success) params.success(data);
      }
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
  getInfo
}