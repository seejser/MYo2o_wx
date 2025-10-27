const imgFilter = (value) => {
  if (value != undefined) {
    if (value.indexOf("http:") == 0 && document.location.protocol == 'https:') {
      value = value.replace(/http/, 'https');
    }
  }
  return value;
};

const phoneFilter = (value) => {

  if (value && value != undefined && value.length == 11) {
    value = value.substr(0, 3) + "****" + value.substr(7);
  }
  return value;
}
const priceFilter = (value) => {
  value = parseFloat(value);
  if (isNaN(value)) {
    return '---'
  }
  return value.toFixed(2);
}

const countFilter = (value) => {
  value = parseFloat(value);
  if (value > 10000) {
    return `${value/10000}万`
  }
  return value;
}

const dateFilter = (str) => {
  var dateStr = str;
  try {
    var date = new Date(dateStr);
    // let dateTime = date.getTime();
    // dateTime += (8 * 60 * 60 * 1000);
    // date = new Date(dateTime);
    var y = date.getFullYear();
    var m = date.getMonth() + 1;
    m = m < 10 ? ('0' + m) : m;
    var d = date.getDate();
    d = d < 10 ? ('0' + d) : d;
    dateStr = y + '-' + m + '-' + d;
  } catch (e) {}
  return dateStr;
}


const dateTimeFilter = (str) => {
  var dateStr = str;
  try {
    var date = new Date(dateStr);
    // let dateTime = date.getTime();
    // dateTime += (8 * 60 * 60 * 1000);
    // date = new Date(dateTime);
    var y = date.getFullYear();
    var m = date.getMonth() + 1;
    m = m < 10 ? ('0' + m) : m;
    var d = date.getDate();
    d = d < 10 ? ('0' + d) : d;
    var h = date.getHours();
    h = h < 10 ? ('0' + h) : h;
    var minute = date.getMinutes();
    minute = minute < 10 ? ('0' + minute) : minute;
    var second = date.getSeconds();
    second = second < 10 ? ('0' + second) : second;
    dateStr = y + '.' + m + '.' + d + ' ' + h + ':' + minute;
    //+':'+second;
  } catch (e) {

  }
  return dateStr;
}

const dateManyDaysFilter = (str) => {
  var dateStr = str;
  try {
    var date = new Date(dateStr);
    var newDate = new Date();
    var y = date.getFullYear();
    var newY = newDate.getFullYear();
    var m = date.getMonth() + 1;
    m = m < 10 ? ('0' + m) : m;
    var newM = newDate.getMonth() + 1;
    newM = newM < 10 ? ('0' + newM) : newM;
    var d = date.getDate();
    d = d < 10 ? ('0' + d) : d;
    var newD = newDate.getDate();
    newD = newD < 10 ? ('0' + newD) : newD;
    var h = date.getHours();
    h = h < 10 ? ('0' + h) : h;
    var minute = date.getMinutes();
    minute = minute < 10 ? ('0' + minute) : minute;
    var second = date.getSeconds();
    second = second < 10 ? ('0' + second) : second;
    if (y == newY && m == newM && d == newD) {
      dateStr = h + ':' + minute;
    } else if (y == newY && m == newM && d == newD-1) {
      dateStr = "昨天";
    }else{
      dateStr =  m + '月' + d + '日';
    }


    //+':'+second;
  } catch (e) {

  }
  return dateStr;
}

const dateTimeRangerFilter = (start, end) => {
  var startDateTime = start;
  var endDateTime = end;
  var date = "";
  try {
    let startDateTimeStr = dateTimeFilter(startDateTime);
    let endDateTimeStr = dateTimeFilter(endDateTime);
    if (startDateTimeStr.split(' ')[0] == endDateTimeStr.split(' ')[0]) {
      date = startDateTimeStr.split(' ')[0] + " " + startDateTimeStr.split(' ')[1] + "-" + endDateTimeStr.split(' ')[1];
    } else {
      date = startDateTimeStr + "-" + endDateTimeStr;
    }
  } catch (e) {
    console.log("e:", e);
  }
  return date;
}


const formatToTime = (num) => {

  let min = Math.floor(num % 3600); //分钟

  let hour = Math.floor(num / 3600);
  let miniute = Math.floor(min / 60);
  let second = Math.floor(num % 60);

  return `${hour > 9 ? hour : '0' + hour}:${miniute > 9 ? miniute : '0' + miniute}:${second > 9 ? second : '0' + second}`

}

module.exports = {
  imgFilter,
  phoneFilter,
  priceFilter,
  countFilter,
  dateFilter,
  dateTimeFilter,
  dateTimeRangerFilter,
  formatToTime,
  dateManyDaysFilter
}