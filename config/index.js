import DevConfig from './dev.js';
import ProConfig from './pro.js';
//const env = "development";
const env = "production";

const BaseConfig = env == 'development' ? DevConfig : ProConfig;
export default BaseConfig;