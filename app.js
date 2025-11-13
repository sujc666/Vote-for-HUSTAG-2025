// app.js
App({
  onLaunch() {
    //版本更新提醒
    this.autoUpdate();
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
    } else {
      wx.cloud.init({
        env: 'cloud1-3g1k0vvvf11307e9', // 替换为你的云环境ID
        traceUser: true,
      });
    }
    // 登录
    wx.login({
      success: res => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
      }
    })
    // const accountInfo = wx.getAccountInfoSync(); 
    // const isShow = accountInfo.miniProgram.envVersion; 
    // wx.setStorageSync('isShow', isShow)
    // console.log(isShow);
  },
  autoUpdate() {
    // 仅在支持 UpdateManager 的环境下执行（绝大多数用户都支持）
    if (wx.canIUse('getUpdateManager')) {
      const updateManager = wx.getUpdateManager();
      updateManager.onCheckForUpdate(res => {
        if (res.hasUpdate) {
          // 第一次提示
          wx.showModal({
            title: '微仔更新提示',
            content: '微仔检测到新版本啦，是否下载新版本并重启小程序？（推荐下载哦~）',
            success: (res1) => {
              if (res1.confirm) {
                this.downLoadAndUpdate(updateManager);
              } else if (res1.cancel) {
                // 二次强制提醒（无取消按钮）
                wx.showModal({
                  title: '微仔温馨提醒',
                  content: '本次版本更新涉及到新的功能添加，旧版本无法正常访问的哦~',
                  showCancel: false, // 隐藏取消按钮
                  confirmText: '确定更新',
                  success: (res2) => {
                    if (res2.confirm) {
                      this.downLoadAndUpdate(updateManager);
                    }
                  }
                });
              }
            }
          });
        }
      });
      // 更新失败处理
      updateManager.onUpdateFailed(() => {
        wx.showModal({
          title: '更新失败',
          content: '新版本已经上线啦，请您删除当前小程序，重新打开哟~',
          showCancel: false
        });
      });
    }
    // 注意：若不支持 getUpdateManager（极罕见），直接静默跳过，不提示
  },
  downLoadAndUpdate(updateManager) {
    wx.showLoading({
      title: '微仔正在下载中',
      mask: true
    });

    updateManager.onUpdateReady(() => {
      wx.hideLoading();
      // 新版本已准备好，应用更新并重启
      updateManager.applyUpdate();
    });
  },

  globalData: {
    userInfo: null,
    // isExamine: true
  }
})
