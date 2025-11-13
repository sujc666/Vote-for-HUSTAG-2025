// 云函数入口文件
const cloud = require('wx-server-sdk')
cloud.init({
  env: "cloud1-8gwoip5y77632a8a"
})
// 云函数入口函数
exports.main = async(event, context) => {
  return await cloud.database().collection('users').get();
}