Page({

  /**
   * 页面的初始数据
   */
  data: {
    departments: [
      "综合事务部", "人力资源部", "社团发展部",
      "社团事务部", "媒体部", "宣传部",
      "新媒体工作室", "数字媒体部", "文艺拓展部"
    ],
    status: {},          // 各部门投票开关状态
    stats: {},            // 统计数据
    activeDept: '' // 记录当前展开的部门
  },

  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
    await this.loadControl();
    await this.loadStats();
  },

  /**
   * 页面下拉刷新
   */
  async refreshData() {
    await this.loadControl();
    await this.loadStats();
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    this.refreshData().then(() => {
      wx.stopPullDownRefresh(); // 确保停止动画
    }).catch(() => {
      wx.stopPullDownRefresh();
    });
  },

  // ================== 工具方法 ==================

  // 拉取全部 Results 数据（最多 1000 条）
  async getAllResults() {
    const db = wx.cloud.database();
    const BATCH_SIZE = 20; // 每次拉取 20 条（可改为 50/100，但需确保不超过云开发限制）
    let totalData = [];

    try {
      // 1. 获取总条数
      const countRes = await db.collection('Results').count();
      const totalCount = countRes.total;
      console.log(`📊 总投票记录数: ${totalCount}`);

      if (totalCount === 0) {
        return [];
      }

      // 2. 分批拉取数据
      for (let i = 0; i < totalCount; i += BATCH_SIZE) {
        const res = await db.collection('Results')
          .skip(i)
          .limit(BATCH_SIZE)
          .get();

        const batchData = res.data || [];
        totalData = totalData.concat(batchData);
        console.log(`✅ 已拉取 ${i + batchData.length} / ${totalCount} 条`);

        // 防止超过 1000 条
        if (totalData.length >= 1000) {
          console.warn('⚠️ 已达到 1000 条上限，停止拉取');
          break;
        }
      }

      console.log(`🎉 共拉取 ${totalData.length} 条记录`);
      return totalData;

    } catch (err) {
      console.error('❌ 拉取投票数据失败:', err);
      wx.showToast({ title: '数据加载异常', icon: 'error' });
      return [];
    }
  },

  // ================== 功能方法 ==================

  // 加载投票开关状态
  async loadControl() {
    const db = wx.cloud.database();
    const status = {};
  
    for (let dept of this.data.departments) {
      try {
        console.log('🔍 正在查询部门:', dept);
        const res = await db.collection('vote_control').doc(dept).get();
        
        if (res.data) {
          console.log('✅ 获取到数据:', res.data);
          status[dept] = res.data.enabled !== undefined ? res.data.enabled : true;
        } else {
          console.log('⚠️ 文档存在但 data 为空');
          status[dept] = true;
        }
      } catch (err) {
        console.error('❌ 查询失败:', dept, err);
        status[dept] = true; // 兜底
      }
    }
  
    console.log('📊 最终加载的开关状态:', status);
    this.setData({ status });
  },

  // 加载并本地统计投票数据（无需云函数）
  async loadStats() {
    wx.showLoading({ title: '统计中…' });

    try {
      console.log('开始拉取投票数据...');
      const votes = await this.getAllResults();
      console.log('拉取到的投票数据:', votes);
      console.log('📊 总投票记录数:', votes.length);
      const departments = this.data.departments;
      const stats = {};

      // 初始化 stats 结构
      departments.forEach(dept => {
        stats[dept] = {
          count: 0,
          totalScore: 0,
          avgScore: 0,
          features: {
            Characteristic0: 0,
            Characteristic1: 0,
            Characteristic2: 0,
            Characteristic3: 0,
            Characteristic4: 0,
            Characteristic5: 0
          }
        };
      });

      // 聚合统计
      votes.forEach(vote => {
        // ✅ 容错：确保 Department 存在且合法
        const dept = vote.Department;
        if (!dept || !stats[dept]) {
          console.warn('跳过无效部门:', dept, '记录ID:', vote._id);
          return;
        }

        stats[dept].count++;
        
        // ✅ 容错：确保 Score 是数字
        const score = Number(vote.Score);
        if (!isNaN(score)) {
          stats[dept].totalScore += score;
        } else {
          console.warn('无效评分:', vote.Score, '记录ID:', vote._id);
        }

        // ✅ 统计每个 judge 字段（即使字段缺失，也不会报错）
        for (let i = 0; i <= 5; i++) {
          // 如果字段不存在，默认为 false
          if (vote[`judge${i}`] === true) {
            stats[dept].features[`Characteristic${i}`]++;
          }
        }
      });

      // 计算平均分
      Object.keys(stats).forEach(dept => {
        const s = stats[dept];
        s.avgScore = s.count > 0 ? parseFloat((s.totalScore / s.count).toFixed(2)) : 0;
      });

      this.setData({ stats });
    } catch (err) {
      console.error('统计失败:', err);
      wx.showToast({ title: '统计出错', icon: 'error' });
    } finally {
      wx.hideLoading();
    }
  },

  // 切换单个部门投票开关
  async toggleDept(e) {
    const dept = e.currentTarget.dataset.dept;
    const newState = !this.data.status[dept];

    try {
      await wx.cloud.database().collection('vote_control').doc(dept).update({
        data: { enabled: newState }
      });
      this.setData({
        [`status.${dept}`]: newState
      });
      wx.showToast({
        title: newState ? '已开启' : '已关闭',
        icon: 'success',
        duration: 1000
      });
    } catch (error) {
      console.error('更新状态失败:', error);
      wx.showToast({ title: '操作失败', icon: 'none' });
    }
  },

  // 点击部门标题展开/收起详情
  viewDeptDetails(e) {
    const dept = e.currentTarget.dataset.dept;
    // 如果当前就是展开的部门，则收起；否则展开
    const newActiveDept = this.data.activeDept === dept ? '' : dept;
    this.setData({
      activeDept: newActiveDept
    });
  },
});

