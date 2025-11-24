/**
 * List转化为MAP
 * @param {*} list 
 */
const ListToMap = (list) => {
  let arr = {};
  list.map((item,index) => {
      arr[item.value] = item.name; 
  })
  return arr;
}

/**
* List转化为KEY
* @param {*} list 
* @returns 
*/
const ListToKey = (list) => {
  let arr = {};
  list.map((item,index) => {
      arr[item.key] = item.value; 
  })
  return arr;
}


const ARTICLE_STYLE_LIST = [
  {
      name : '视频',
      value: 1,
      key:'video',
  },
  {
      name : '图文链接',
      value: 2,
      key:'link',
  },
  {
      name : '富文本',
      value: 3,
      key:'rich',
  },
]

const ARTICLE_STYLE_MAP = ListToMap(ARTICLE_STYLE_LIST);
const ARTICLE_STYLE_KEY = ListToKey(ARTICLE_STYLE_LIST);

// 消息状态
const MESSAGE_STATUS_LIST = [
  {
      name : '未读',
      value: 1,
      key:'unRead',
  },
  {
      name : '已读',
      value: 2,
      key:'readed',
  },
]
const MESSAGE_STATUS_MAP = ListToMap(MESSAGE_STATUS_LIST);
const MESSAGE_STATUS_KEY = ListToKey(MESSAGE_STATUS_LIST);

// 消息来源
const MESSAGE_STYLE_LIST = [
  {
      name : '帖子评论',
      value: 1,
      key:'postComment',
  },
  {
      name : '评论回复',
      value: 2,
      key:'commentReback',
  },
]
const MESSAGE_STYLE_MAP = ListToMap(MESSAGE_STYLE_LIST);
const MESSAGE_STYLE_KEY = ListToKey(MESSAGE_STYLE_LIST);

// banner
const BANNER_BELONG_LIST = [
  {
      name : '首页',
      value: 1,
      key:'home',
  },
  {
      name : '核心业务',
      value: 2,
      key:'transaction',
  },
]
const BANNER_BELONG_MAP = ListToMap(BANNER_BELONG_LIST);
const BANNER_BELONG_KEY = ListToKey(BANNER_BELONG_LIST);

// 协议
const INFO_STYLE_LIST = [
  {
      name : '用户隐私政策',
      value: 1,
      key:'privacy_agreement',
  },
  {
      name : '用户服务协议',
      value: 2,
      key:'user_agreement',
  },
]
const INFO_STYLE_MAP = ListToMap(INFO_STYLE_LIST);
const INFO_STYLE_KEY = ListToKey(INFO_STYLE_LIST);

// 证件
const CERTIFICATE_STYLE_LIST = [
  {
      name : '身份证',
      value: 1,
      key: "IdCard",
  },
  {
      name : '驾驶证',
      value: 2,
      key: "DrivingLicence",
  },
  {
      name : '护照',
      value: 3,
      key: "Passport",
  },
]
const CERTIFICATE_STYLE_MAP = ListToMap(CERTIFICATE_STYLE_LIST);
const CERTIFICATE_STYLE_KEY = ListToKey(CERTIFICATE_STYLE_LIST);

// 业务
const TRANSACTION_TAG_LIST = [
  {
      name : '工签咨询',
      value: 1,
      key: "WorkPermitService",
  },
  {
      name : '外交服务',
      value: 2,
      key: "DiplomaticService",
  },
  {
      name : '劳务派遣',
      value: 3,
      key: "LabourRecruitment",
  },
  {
      name : '物流服务',
      value: 4,
      key: "LogisticsServices",
  },
  {
      name : 'IT服务',
      value: 5,
      key: "ITServices",
  },
  {
      name : '企业咨询',
      value: 6,
      key: "BusinessRegistration",
  },
]
const TRANSACTION_TAG_MAP = ListToMap(TRANSACTION_TAG_LIST);
const TRANSACTION_TAG_KEY = ListToKey(TRANSACTION_TAG_LIST);


module.exports = {
  ARTICLE_STYLE_LIST,
  ARTICLE_STYLE_MAP,
  ARTICLE_STYLE_KEY,
  MESSAGE_STATUS_LIST,
  MESSAGE_STATUS_MAP,
  MESSAGE_STATUS_KEY,
  MESSAGE_STYLE_LIST,
  MESSAGE_STYLE_MAP,
  MESSAGE_STYLE_KEY,
  BANNER_BELONG_LIST,
  BANNER_BELONG_MAP,
  BANNER_BELONG_KEY,
  INFO_STYLE_LIST,
  INFO_STYLE_MAP,
  INFO_STYLE_KEY,
  CERTIFICATE_STYLE_LIST,
  CERTIFICATE_STYLE_MAP,
  CERTIFICATE_STYLE_KEY,
  TRANSACTION_TAG_LIST,
  TRANSACTION_TAG_MAP,
  TRANSACTION_TAG_KEY,
}