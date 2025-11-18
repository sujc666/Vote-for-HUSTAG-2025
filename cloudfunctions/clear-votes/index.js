// cloudfunctions/clear-votes/index.js

// return "❌ 此函数已停用！";
const cloud = require('wx-server-sdk');

// 初始化：明确指定你的环境 ID（关键！）
cloud.init({
  env: 'cloud1-3g1k0vvvf11307e9' // ← ← ← 替换成你自己的环境 ID！
});

const db = cloud.database();

exports.main = async (event, context) => {
  try {
    // 先查一条数据确认集合是否存在
    const testRes = await db.collection('Results').limit(1).get();
    console.log('当前集合记录数:', testRes.data.length);
    
    let count = 0;
    const MAX_DELETE = 300; // 防超时

    while (count < MAX_DELETE) {
      const res = await db.collection('Results').limit(20).get();
      if (res.data.length === 0) break;

      // 逐条删除（兼容所有版本）
      for (let i = 0; i < res.data.length; i++) {
        await db.collection('Results').doc(res.data[i]._id).remove();
        count++;
      }
    }

    return count === 0 
      ? "✅ 集合为空，无需删除" 
      : `✅ 已删除 ${count} 条记录${count >= MAX_DELETE ? '（可能未删完）' : ''}`;
      
  } catch (err) {
    console.error('删除失败:', err);
    return `❌ 错误: ${err.message}`;
  }
};