// pages/home/home.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    showAdmin: wx.getStorageSync('isShow'),
    //欢迎框控制量
    on: false,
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
    col: 1,
    //重复投票判断
    ctrl: 1,
    //部门序号
    num: 0,
    // 部门-节目映射表（新增，用于简化逻辑）
    programMap: {
      '综合事务部': '总裁驾到之“财”子佳人',
      '人力资源部': '人资穿越之叶绿素上位记',
      '社团发展部': '甄嬛传之金微仔奖争夺战',
      '社团事务部': '星图之上',
      '媒体部': '燃尽的硬核串烧',
      '宣传部': '谁杀死了周日',
      '新媒体工作室': '大小姐请看病',
      '数字媒体部': '雷雨-我们这一代',
      '文艺拓展部': '重生之魔童降世大闹文拓面试'
    }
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

    // === 管理员判断 ===
    const ADMIN_ID = '6115201314'; // ← 指定的管理员学号
    if (inputID === ADMIN_ID) {
      // 管理员：跳转到管理页
      wx.showToast({ title: '管理员模式', icon: 'success' });
      setTimeout(() => {
        wx.navigateTo({ url: '/pages/admin/admin' });
      }, 500);
      return;
    }

    // 第一步：格式校验
    if (!inputID || inputID.length !== 9) {
      wx.showToast({ title: '请输入9位学号', icon: 'none' });
      return;
    }
    const numID = parseInt(inputID, 10);
    if (isNaN(numID) || numID < 201900000 || numID > 202599999) {
      wx.showToast({ title: '请输入正确的学号', icon: 'none' });
      return;
    }

    // === 3. 通过校验，设置状态 ===
    this.setData({
      popover: false,
      on: true
    });

    // 第二步：查询数据库，判断学号是否在有效名单中
    /*try {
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
    } */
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
  IDInput: function (e) {
    this.setData({
      userID: e.detail.value
    })
  },

  nonum(e) {
    var retNum = /^\d*$/;
    //retNum.test()用于检测括号里面的数据是否为数字
    if (!retNum.test(e.detail.value)) {
      wx.showToast({
        title: '请输入正确的学号',
        icon: 'none'
      })
      this.setData({
        userID: '' // 优化：清空输入而非设置为202
      })
    }
  },

  //弹窗完结

  //下拉框功能函数
  bindShowMsg1() {
    this.setData({
      select1: !this.data.select1
    })
  },

  bindShowMsg2() {
    this.setData({
      select2: !this.data.select2
    })
  },

  mySelect(e) {
    var name = e.currentTarget.dataset.name
    this.setData({
      initial1: name,
      select1: false,
      // 优化：通过映射表设置节目，减少if判断
      initial2: this.data.programMap[name] || '请选择节目'
    })
  },

  mySelect2(e) {
    var name2 = e.currentTarget.dataset.name2
    this.setData({
      initial2: name2,
      select2: false
    })
  },

  //下拉框完结

  //点击按钮变色
  /**
   * 处理触摸事件，将列数设置为2
   */
  touch() {
    this.setData({
      col: 2
    })
  },

  off() {
    this.setData({
      col: 1
    })
  },

  //页面跳转
  jump1: function () {
    wx.navigateTo({
      url: '../vote/vote',
    })
  },

  //跳转到投票界面并判断是否已经投票
  gototoupiao() {
    const { initial1, initial2, ctrl, programMap } = this.data;

    // 校验部门和节目选择
    if (initial1 === '请选择部门' || initial2 === '请选择节目') {
      wx.showToast({
        title: '请先选择部门和节目',
        icon: 'none'
      })
      return;
    }

    // 校验是否已投票
    if (ctrl === 0) {
      wx.showToast({
        title: '您已经投过票了',
        icon: 'none'
      })
      return;
    }

    // 优化：通过映射表获取节目，简化跳转逻辑
    const program = programMap[initial1];
    if (program) {
      wx.navigateTo({
        url: `/pages/vote/vote?name=${initial1}&program=${program}`
      })
    }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  /*
  onLoad(options) {
    const info = wx.getAccountInfoSync();
    // 只有 develop 才显示审核页，开发时使用 false
    this.setData({
      // showAdmin: false
      showAdmin: info.miniProgram.envVersion === 'develop'
    });
    console.log(this.data.showAdmin);
  },
  // 此方法暂时已经失效
  */
  async onLoad(options) {
    // 1. 先设为 true
    let showAdmin = true;
    try {
      // 2. 从数据库读取开关
      const res = await wx.cloud.database().collection('config').doc('showSwitch').get();
      
      if (res.data?.showAdmin !== undefined) {
        showAdmin = res.data.showAdmin;
      }
    } catch (err) {
      console.log('读取开关失败，使用默认值:', err);
      // 读取失败就保持 false（审核安全）
    }

    // 3. 设置页面数据
    this.setData({ showAdmin });
    console.log('home showAdmin:', showAdmin);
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