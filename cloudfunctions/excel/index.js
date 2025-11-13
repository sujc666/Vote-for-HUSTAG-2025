const cloud = require('wx-server-sdk')
//这里最好也初始化一下你的云开发环境
cloud.init({
  env: "cloud1-8gwoip5y77632a8a"
})
//操作excel用的类库
const xlsx = require('node-xlsx');
 
// 云函数入口函数
exports.main = async(event, context) => {
  try {
    let {userdata} = event
    
    //1,定义excel表格名
    let dataCVS = 'Results.xlsx'
    //2，定义存储数据的
    let alldata = [];
    let row = ['id', '学号', '投票部门','投票节目','得分','节目特点','投票时间']; //表属性
    alldata.push(row);
 
    for (let key in userdata) {
      let arr = [];
      arr.push(userdata[key].id);
      arr.push(userdata[key].UserID);
      arr.push(userdata[key].Department);
      arr.push(userdata[key].Program);
      arr.push(userdata[key].Score);
      arr.push(userdata[key].Characteristic);
      arr.push(userdata[key].time);
      alldata.push(arr)
    }
    //3，把数据保存到excel里
    var buffer = await xlsx.build([{
      name: "mySheetName",
      data: alldata
    }]);
    //4，把excel文件保存到云存储里
    return await cloud.uploadFile({
      cloudPath: dataCVS,
      fileContent: buffer, //excel二进制文件
    })
 
  } catch (e) {
    console.error(e)
    return e
  }
}
 