import CommonAPI from '../api/common';
/**
 * 选择图片并且上传
 */
const chooseImageAndUpload = async function(params){
  let response = {code: -1,msg:'',data:[]};
  try{
    let maxCount = params.maxCount ? params.maxCount : 9;
    let tempFilePaths = await chooseImage(maxCount);
    console.log("tempFilePaths:",tempFilePaths);
    if(tempFilePaths && tempFilePaths.length > 0){
      wx.showLoading({
        title: '上传中',
      })
      let imageList = [];
      for(var i = 0, l = tempFilePaths.length; i < l; i++){
        let fileName  = tempFilePaths[i];
        let ossConfig = await getOssConfig();
        let imageUrl = await uploadFile(ossConfig,fileName);
        imageList.push(imageUrl);
      }
      wx.hideLoading()
      response.code = 0;
      response.msg = "上传成功";
      response.data = imageList;
      return response;
    }
    
  }catch(e){
    console.log("e:",e); 
  }
  wx.hideLoading();
  response.msg = '上传异常,请重新操作';
  return response;
  
}

const fileUpload = async function(fileName){
  let response = {code: -1,msg:'',data:''};
  try{
    if(fileName && fileName != ""){
      wx.showLoading({
        title: '上传中',
      })
      let ossConfig = await getOssConfig();
      let imageUrl = await uploadFile(ossConfig,fileName);
      if(imageUrl && imageUrl != null){
        wx.hideLoading()
        response.code = 0;
        response.msg = "上传成功";
        response.data = imageUrl;
        return response;
      }
    }
  }catch(e){
    console.log("e:",e);
  }
  wx.hideLoading();
  response.msg = '上传异常,请重新操作';
  return response;
  
}



const chooseImage = async function(maxCount){
  return new Promise(function(resolve,reject){
    wx.chooseImage({
      count: maxCount,
      sizeType: ['original','compressed'],
      sourceType: ['album', 'camera'],
      success (res) {
        // tempFilePath可以作为img标签的src属性显示图片
        const tempFilePaths = res.tempFilePaths;
        resolve(tempFilePaths);
      }
    })
  });
}

const chooseVideoAndUpload = async function(){
  let response = {code: -1,msg:'',data:''};
  try{
    let tempFiles = await chooseVideo();
    console.log("tempFiles:",tempFiles);
    if(!tempFiles || tempFiles.length <= 0){
      return response;
    }
    let tempFile = tempFiles[0];
    if(tempFile.size > 10 * 1024 * 1024){
      response.msg = "视频超过10M,不能上传";
      return response;
    }
    wx.showLoading({
      title: '上传中',
    })
    let ossConfig = await getOssConfig();
    let videoUrl = await uploadFile(ossConfig,tempFile.tempFilePath);
    wx.hideLoading()
    if(videoUrl){
      response.code = 0;
      response.msg = "上传成功";
      response.data = videoUrl;
      return response;
    } 
  }catch(e){
    console.log("e:",e); 
  }
  wx.hideLoading();
  response.msg = '上传异常,请重新操作';
  return response;
  
}


const chooseVideo = async function(){
  return new Promise(function(resolve,reject){
    wx.chooseMedia({
      count: 1,
      mediaType: ['image','video'],
      sourceType: ['album', 'camera'],
      success (res) {
        // tempFilePath可以作为img标签的src属性显示图片
        const tempFiles = res.tempFiles;
        resolve(tempFiles);
      }
    })
  });
}

const getOssConfig = async () => {
  return new Promise(function(resolve,reject){
    CommonAPI.getOssConfig({
      success: (res) =>  {
        resolve(res);
      },
      fail:() => {
        reject();
      }
    })
  })
}

const uploadFile = async function(ossConfig,filename){
  return new Promise(function(reslove,reject){
    // 添加配置参数
    let sec_name = 'jpg';
    sec_name = filename.substring(filename.lastIndexOf('.') + 1);
    wx.uploadFile({
      url: ossConfig.host,
      filePath: filename,
      name: 'file',
      formData:{
        name: filename,
        OSSAccessKeyId: ossConfig.OSSAccessKeyId,
        policy: ossConfig.policy,
        Signature: ossConfig.signature,
        key: ossConfig.startsWith + ossConfig.saveName + '.' + sec_name,
        success_action_status: "201"
      },
      success:function(res){
        if(res.statusCode == 201){
          let fileUrl = ossConfig.host + "/" + ossConfig.startsWith + ossConfig.saveName + '.' + sec_name;  
          reslove(fileUrl);
        }else{
          reslove("");
        }   
      },
      fail: function(res){
        console.log("errorRes:",res);
        reslove("");
      }
    })
  })
  
  
}

module.exports = {
  chooseImageAndUpload,
  fileUpload,
  chooseVideoAndUpload
}