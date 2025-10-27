import mineRequest from '../utils/request.js';

/**
 * 获取oss配置
 */
const getOssConfig = (params) => {
  mineRequest.get({
    funUrl: 'common/getOssConfig',
    data:{
      dirpath: "user/"
    },
    success: (res) => {
      let {code,msg,data} = res;
      if(code == 0){
        if(params.success) params.success(data);
      }else{
        wx.$toast(msg);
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


module.exports = {
  getOssConfig
}