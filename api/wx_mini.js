import mineRequest from '../utils/request.js';

const getCodeInfo = (code) => {
  return new Promise(function (resolve, reject) {
    mineRequest.get({
      funUrl: 'wx_mini/getCodeInfo',
      data: {
        code
      },
      success: (res) => {
        let {code,msg,data} = res;
        if(code  !=  0){
          wx.$toastError(msg);
          return false;
        }
        resolve(data);
      },
      fail: (result) => {
        wx.$toastError("异常");
      }
    })
  }) 
}



module.exports= {
  getCodeInfo
}