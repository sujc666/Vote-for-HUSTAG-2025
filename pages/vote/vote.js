// pages/vote/vote.js
// app.js
var util = require('../../utils/util.js')
var Results_time = util.formatTime(new Date())
var Results_Department = ''
var Results_Program = ''
var Results_Score = 7
var Results_Characteritic = ["服道化美观", "完成度高", "演技好", "协作默契", "剧情合理", "主题明确有深度"]
Page({
  
  /**
   * 页面的初始数据
   */
  data: {
    showAdmin:wx.getStorageSync('isShow'),
    num:0,
    statusBarHeight:0,
    point : 7,
    //显示庆祝动画
    showCelebration: false,
    //下拉框初始内容
    initial1: "请选择部门",
    initial2: "请选择节目",
    checks: [
      { name: "服道化美观", value: '0', checked: false },
      { name: "完成度高", value: '1', checked: false },
      { name: "演技好", value: '2', checked: false },
      { name: "协作默契", value: '3', checked: false },
      { name: "剧情合理", value: '4', checked: false },
      { name: "主题明确有深度", value: '5', checked: false },
    ]
  },
  /*
  评分细则：特殊奖项评选凭借观众的“节目突出特点”投票结果生成。最佳舞台奖由获得最多“服道化美观”“完成度高”选项的节目获得；最佳演绎奖由获得最多“演技好”“协作默契”选项的节目获得；最佳主题奖由获得最多“剧情合理”“主题明确有深度”选项最多的节目获得。（设置考量：最佳舞台奖评比服化道，最佳演绎奖评比演员演绎，最佳主题奖评比制作编剧。）
  */

  sliderchanging :function (e) {
    this.setData({
      point:e.detail.value
    })
    console.log(e.detail.value)
    console.log(this.data.point)
    Results_Score=this.data.point;
  },
  genghuan: function(e){
    this.setData({ 
      colorIndex:e.currentTarget.dataset.index
    });
  },
   /** 跳转到第二页页面 */
   jumpToDetail() {
    wx.showModal({
      title: '确定投票',
      content: '每部手机仅可为每个部门投出一票',
      success: async function (res) { 
        if (res.confirm) {
          console.log('用户点击确定');
          console.log(Results_Department);
          console.log(Results_Program);
          console.log(Results_Score);
          console.log(Results_Characteritic);
          Results_time = util.formatTime(new Date());
          console.log(Results_time);
  
          // 先检查部门投票是否开启
          try {
            const db = wx.cloud.database();
            const deptRes = await db.collection('vote_control').doc(Results_Department).get();
            if (!deptRes.data?.enabled) {
              wx.showToast({
                title: '该部门投票已关闭',
                icon: 'error',
                duration: 2000
              });
              return; // 关闭状态直接返回，不提交投票
            }
          } catch (err) {
            console.error('检查投票状态失败:', err);
            wx.showToast({
              title: '验证失败',
              icon: 'error',
              duration: 2000
            });
            return;
          }
  
          // 验证通过，提交投票
          wx.cloud.database().collection('Results').add({
            data: {
              UserID: wx.getStorageSync('userID'),
              Department: Results_Department,
              Program: Results_Program,
              Score: Results_Score,
              Characteristic0: Results_Characteritic[0]?.name || '',
              judge0: Results_Characteritic[0]?.checked || false,
              Characteristic1: Results_Characteritic[1]?.name || '',
              judge1: Results_Characteritic[1]?.checked || false,
              Characteristic2: Results_Characteritic[2]?.name || '',
              judge2: Results_Characteritic[2]?.checked || false,
              Characteristic3: Results_Characteritic[3]?.name || '',
              judge3: Results_Characteritic[3]?.checked || false,
              Characteristic4: Results_Characteritic[4]?.name || '',
              judge4: Results_Characteritic[4]?.checked || false,
              Characteristic5: Results_Characteritic[5]?.name || '',
              judge5: Results_Characteritic[5]?.checked || false,
              time: Results_time,
            },
            success: function () {
              wx.showToast({
                title: '提交成功',
                duration: 500,
                success: function () {
                  const pages = getCurrentPages();
                  const currentPage = pages[pages.length - 1];
                  currentPage.setData({ showCelebration: true });
  
                  currentPage.returnTimer = setTimeout(function () {
                    wx.reLaunch({
                      url: '../home/home'
                    });
                  }, 4000);
                }
              });
            },
            fail: function (err) {
              console.error('数据库提交失败:', err);
              wx.showToast({
                title: '提交失败',
                icon: 'error',
                duration: 2000
              });
            }
          });
        } else {
          console.log('用户点击取消');
        }
      }
    });
  },

clicks: function (e) {
  let index = e.currentTarget.dataset.index;
  let arrs = this.data.checks;
  if (arrs[index].checked == false) {
    arrs[index].checked = true;
  } else {
    arrs[index].checked = false;
  }
  this.setData({
    checks: arrs
  })
  Results_Characteritic=this.data.checks;
},

  

   

  /**
   * 生命周期函数--监听页面加载
   */
   async onLoad(options) {
    console.log(options);
    this.setData({
      initial1:options.name,
      initial2:options.program,
      })
    Results_Department=options.name;
    Results_Program=options.program;
    console.log(this.data.initial1);
    console.log(this.data.initial2);
    /*
    const info = wx.getAccountInfoSync();
    // 实时判断：只有 develop 才显示审核页，开发时使用 false
    this.setData({
      // showAdmin: false 
      showAdmin: info.miniProgram.envVersion === 'develop'
    });
    console.log(this.data.showAdmin);
    */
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
    console.log('vote showAdmin:', showAdmin);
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
 
  },
})


