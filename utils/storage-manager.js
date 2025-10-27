async function set(key, data) {
  await wx.setStorage({
    key,
    data: JSON.stringify(data),
  });
}

async function remove(key) {
  await wx.removeStorage({
    key: key,
  });
}

async function get(key) {
  return new Promise((resolve, reject) => {
    wx.getStorage({
      key,
      success: function (res) {
        console.log("res:",res);
        if(res.data){
          resolve(JSON.parse(res.data));
        }else{
          resolve(null);
        }
      },
      fail: function (e) {
        resolve(null);
      },
    });
  });
}

module.exports = {
  set,
  get,
  remove
};