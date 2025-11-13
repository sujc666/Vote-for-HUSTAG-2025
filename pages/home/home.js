// pages/home/home.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    showAdmin:wx.getStorageSync('isShow'),
    //欢迎框控制量
    on:false,
    //输入的学号
    userID: null,
    //弹窗控制量
    popover: true,
    //下拉框控制量
    select1: false,
    select2: false,
    //下拉框初始内容
    initial1: '请选择部门',
    initial2: '请选择节目',
    //按钮颜色控制量
    col:1,
    //重复投票判断
    ctrl:1,
    //部门序号
    num:0,
  },
  //控制弹窗开闭函数
  show: function (e) {
    this.setData({
      popover: true
    })
  },

hide_get: async function (e) {
  const that = this;
  const inputID = this.data.userID;
  console.log("用户输入的学号（字符串）:", inputID, typeof inputID);
  // 第一步：格式校验
  if (!inputID || inputID.length !== 9) {
    wx.showToast({ title: '请输入9位学号', icon: 'none' });
    return;
  }
  const numID = parseInt(inputID, 10);
  if (isNaN(numID) || numID < 202100000 || numID > 202599999) {
    wx.showToast({ title: '请输入正确的学号', icon: 'none' });
    return;
  }
  // 特殊管理员学号
  if (inputID === '123412345') {
    await wx.cloud.callFunction({ name: 'excel' });
    wx.showToast({ title: '下载成功', icon: 'none' });
    return;
  }
  // 第二步：查询数据库，判断学号是否在有效名单中
  try {
    const db = wx.cloud.database();
    console.log("准备查询数据库，条件:", { studentID: inputID });
    const result = await db.collection('allowed_students') // 替换为你的集合名
      .where({ studentID: inputID })
      .limit(1)
      .get();
    console.log("数据库查询结果:", result);
    if (result.data && result.data.length > 0) {
      // 学号存在，允许进入
      that.setData({
        popover: false,
        on: true
      });
      wx.setStorageSync('userID', inputID);
    } else {
      // 学号不存在
      wx.showToast({
        title: '学号不在有效投票名单中',
        icon: 'none'
      });
    }
  } catch (err) {
    console.error('数据库查询失败:', err);
    wx.showToast({
      title: '验证失败，请重试',
      icon: 'none'
    });
  }
},
/*
hide_get: function (e) {
  //参数判断
  var that = this
  if(that.data.userID.length=='9'&&(that.data.userID/100000)<=2025&&(that.data.userID/100000)>=2021){
       this.setData({
    popover: false
  })
  this.setData({
    on: true
  })
   //将学号数据本地缓存化
   wx.setStorageSync('userID',this.data.userID)
  }
  else if(that.data.userID === 123412345){
      wx.cloud.callFunction({
        name:'excel'
      });
      console.log("下载成功");
      wx.showToast({
        title: '下载成功',
        icon:'none'
      });
    }
    else{
    wx.showToast({
      title: '请输入正确的学号',
      icon:'none'
    })
    }
},*/

 //获取输入的参数
IDInput:function (e) {
  this.data.userID = e.detail.value
  this.setData({
  userID: e.detail.value
  })
},
nonum(e){
  var retNum = /^\d*$/;
  //retNum.test()用于检测括号里面的数据是否为数字
  if(!retNum.test(e.detail.value)){
    wx.showToast({
      title: '请输入正确的学号',
      icon:'none'
    })
    this.setData({
      userID: 202
    })
  }
},
//弹窗完结
//下拉框功能函数
bindShowMsg1() {
  this.setData({ 
      select1:!this.data.select1
  })
},
bindShowMsg2() {
  this.setData({
      select2:!this.data.select2
  })
},
mySelect(e) {
 var name = e.currentTarget.dataset.name
 this.setData({
    initial1: name,
     select1: false
 })
 if(this.data.initial1 === '综合事务部'){
   this.setData({
     initial2:'总裁驾到之“财”子佳人'
   })
 }
if(this.data.initial1 === '人力资源部'){
  this.setData({
    initial2:'人资穿越之帮吏部侍郎成功上位'
  })
}
if(this.data.initial1 === '社团发展部'){
  this.setData({
    initial2:'甄嬛歪传之金微仔奖争夺战'
  })
}
if(this.data.initial1 === '社团事务部'){
  this.setData({
    initial2:'星图之上'
  })
}
if(this.data.initial1 === '媒体部'){
  this.setData({
    initial2:'哈基米啊哈基米！'
  })
}
if(this.data.initial1 === '宣传部'){
  this.setData({
    initial2:'谁杀死了周日'
  })
}
if(this.data.initial1 === '新媒体工作室'){
  this.setData({
    initial2:'花和大小姐，今晚先护哪个？'
  })
}
if(this.data.initial1 === '数字媒体部'){
  this.setData({
    initial2:'雷雨-我们这一代'
  })
}
if(this.data.initial1 === '文艺拓展部'){
  this.setData({
    initial2:'重生之魔童降世大闹文拓面试'
  })
}
},
mySelect2(e) {
  var name2 = e.currentTarget.dataset.name2
  this.setData({
     initial2: name2,
      select2: false
  })
 },
//下拉框完结
//进入投票功能
gototoupiao(){
  console.log('success')
},
//点击按钮变色
touch(){
  this.setData({
    col:2
})
},
off(){
  this.setData({
    col:1
})
},

//页面跳转
jump1:function(){
  wx.navigateTo({
    url: '../vote/vote',
  })
},


//跳转到投票界面并判断是否已经投票
gototoupiao(){
  if(this.data.initial1 !== '请选择部门'&&this.data.initial2 !== '请选择节目') {
      if(this.data.ctrl !== 0){
        if(this.data.initial1 === '综合事务部'){
          wx.navigateTo({
            url: '/pages/vote/vote?name=综合事务部&program=总裁驾到之“财”子佳人'
          })
        }
        if(this.data.initial1 === '人力资源部'){
          wx.navigateTo({
            url: '/pages/vote/vote?name=人力资源部&program=人资穿越之帮吏部侍郎成功上位'
          })
        }
        if(this.data.initial1 === '社团发展部'){
          wx.navigateTo({
            url: '/pages/vote/vote?name=社团发展部&program=甄嬛歪传之金微仔奖争夺战'
          })
        }
        if(this.data.initial1 === '社团事务部'){
          wx.navigateTo({
            url: '/pages/vote/vote?name=社团事务部&program=星图之上'
          })
        }
        if(this.data.initial1 === '媒体部'){
          wx.navigateTo({
            url: '/pages/vote/vote?name=媒体部&program=哈基米啊哈基米！'
          })
        }
        if(this.data.initial1 === '宣传部'){
          wx.navigateTo({
            url: '/pages/vote/vote?name=宣传部&program=谁杀死了周日'
          })
        }
        if(this.data.initial1 === '新媒体工作室'){
          wx.navigateTo({
            url: '/pages/vote/vote?name=新媒体工作室&program=花和大小姐，今晚先护哪个？'
          })
        }
        if(this.data.initial1 === '数字媒体部'){
          wx.navigateTo({
            url: '/pages/vote/vote?name=数字媒体部&program=雷雨-我们这一代'
          })
        }
        if(this.data.initial1 === '文艺拓展部'){
          wx.navigateTo({
            url: '/pages/vote/vote?name=文艺拓展部&program=重生之魔童降世大闹文拓面试'
          })
        }
        
        
      }else{
        wx.showToast({
          title: '您已经投过票了',
          icon:'none'
        })
      }
  }else{
    wx.showToast({
      title: '请先选择部门和节目',
      icon:'none'
    })
  }
},

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    const info = wx.getAccountInfoSync();
    // 只有 develop 才显示审核页，开发时使用 false
    this.setData({
      // showAdmin: false 
      showAdmin: info.miniProgram.envVersion === 'develop'
    });
    console.log(this.data.showAdmin);
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})
