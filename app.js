// app.js
App({
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录
    wx.login({
      success: (res) => {
        if (res.code) {
          // 可将 code 发送给后端换取 openid, session_key 等
          console.log('登录成功', res.code)
        }
      }
    })
  },
  globalData: {
    userInfo: null
  }
})
