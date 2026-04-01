<template>
  <div>
    <!-- Welcome banner -->
    <div class="welcome-banner">
      <div class="welcome-text">
        <h2>早上好，李明 👋</h2>
        <p>今天是充实的一天，您有 3 个项目待处理，5 条新通知</p>
        <div class="welcome-stats">
          <div class="welcome-stat"><div class="value">12</div><div class="label">进行中项目</div></div>
          <div class="welcome-stat"><div class="value">89%</div><div class="label">本周完成率</div></div>
          <div class="welcome-stat"><div class="value">5h</div><div class="label">节省时间</div></div>
        </div>
      </div>
      <router-link to="/projects" class="banner-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        新建项目
      </router-link>
    </div>

    <!-- Stats -->
    <div class="stats-grid">
      <div v-for="s in stats" :key="s.label" class="stat-card">
        <div class="icon" :class="s.color">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" v-html="s.icon"></svg>
        </div>
        <div class="value">{{ s.value }}</div>
        <div class="label">{{ s.label }}</div>
        <div v-if="s.trend" class="trend" :class="s.trendDir">{{ s.trend }}</div>
      </div>
    </div>

    <!-- Grid -->
    <div class="grid-2">
      <!-- Recent Activity -->
      <div class="card">
        <div class="card-header">
          <div class="card-title"><span class="dot"></span>最近活动</div>
          <router-link to="/notifications">查看全部</router-link>
        </div>
        <div class="card-body">
          <div v-for="a in activities" :key="a.time" class="activity-item">
            <div class="activity-icon" :class="a.color">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" v-html="a.icon"></svg>
            </div>
            <div class="activity-content">
              <p>{{ a.text }}</p>
              <span>{{ a.meta }}</span>
            </div>
            <span class="activity-time">{{ a.time }}</span>
          </div>
        </div>
      </div>

      <!-- Project Progress -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">项目进度</div>
          <router-link to="/projects">管理</router-link>
        </div>
        <div class="card-body">
          <div v-for="p in projects" :key="p.name" class="progress-item">
            <div class="progress-header">
              <span class="progress-label">{{ p.name }}</span>
              <span class="progress-value">{{ p.pct }}%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" :style="{ width: p.pct + '%' }"></div></div>
          </div>
          <div class="quick-actions">
            <button v-for="a in quickActions" :key="a.label" class="qa-btn">
              <div class="qa-icon" v-html="a.icon"></div>
              <span>{{ a.label }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const stats = [
  { label: '总项目数', value: '24', color: 'orange', icon: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>', trend: '↑ 12% 较上月', trendDir: 'up' },
  { label: '活跃用户', value: '1,284', color: 'green', icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>', trend: '↑ 8.3% 较上周', trendDir: 'up' },
  { label: '系统可用性', value: '99.9%', color: 'pink', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', trend: '↑ 0.1%', trendDir: 'up' },
  { label: '本月收入', value: '¥48.6K', color: 'blue', icon: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>', trend: '↑ 23.1%', trendDir: 'up' }
]

const activities = [
  { text: '<strong>王小红</strong> 完成了「用户调研报告」的设计评审', meta: '产品设计 · 今天 10:32', time: '2小时前', color: 'green', icon: '<polyline points="20 6 9 17 4 12"/>' },
  { text: '<strong>张伟</strong> 上传了 12 张新素材到「品牌升级」项目', meta: '资产管理 · 今天 09:15', time: '3小时前', color: 'orange', icon: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>' },
  { text: '<strong>陈思</strong> 邀请你加入「营销自动化」团队', meta: '团队协作 · 昨天 18:42', time: '昨天', color: 'pink', icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>' }
]

const projects = [
  { name: '品牌视觉升级', pct: 78 },
  { name: 'App 2.0 开发', pct: 52 },
  { name: '用户增长策略', pct: 91 },
  { name: '数据看板搭建', pct: 34 }
]

const quickActions = [
  { label: '新建文档', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>' },
  { label: '添加任务', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>' }
]
</script>

<style scoped>
.welcome-banner {
  background: linear-gradient(135deg, #1C1917 0%, #44403C 100%);
  border-radius: var(--radius-lg);
  padding: 36px 40px;
  margin-bottom: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.welcome-banner::before {
  content: '';
  position: absolute;
  right: -40px;
  top: -40px;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(251, 146, 60, 0.2) 0%, transparent 70%);
}

.welcome-text h2 {
  font-size: 24px;
  font-weight: 700;
  color: white;
  margin-bottom: 6px;
}

.welcome-text p {
  font-size: 15px;
  color: var(--color-sidebar-text);
  margin-bottom: 24px;
}

.welcome-stats {
  display: flex;
  gap: 32px;
  position: relative;
  z-index: 1;
}

.welcome-stat { text-align: center; }
.welcome-stat .value { font-size: 28px; font-weight: 700; color: var(--color-primary); }
.welcome-stat .label { font-size: 12px; color: var(--color-sidebar-text); margin-top: 2px; }

.banner-btn {
  padding: 12px 24px;
  background: linear-gradient(135deg, var(--color-primary), #F97316);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 600;
  font-family: var(--font-sans);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 14px rgba(251, 146, 60, 0.4);
  transition: var(--transition);
  text-decoration: none;
  position: relative;
  z-index: 1;
  white-space: nowrap;
}

.banner-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(251, 146, 60, 0.5);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 28px;
}

.stat-card {
  background: var(--color-surface);
  border-radius: var(--radius-md);
  padding: 24px;
  border: 1px solid var(--color-border);
  transition: var(--transition);
}

.stat-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.stat-card .icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.stat-card .icon.orange { background: var(--color-primary-light); color: var(--color-primary); }
.stat-card .icon.green { background: var(--color-success-light); color: var(--color-success); }
.stat-card .icon.pink { background: var(--color-accent-light); color: var(--color-accent); }
.stat-card .icon.blue { background: #DBEAFE; color: #3B82F6; }

.stat-card .value { font-size: 28px; font-weight: 700; color: var(--color-text); margin-bottom: 4px; }
.stat-card .label { font-size: 14px; color: var(--color-text-secondary); }

.stat-card .trend {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
  margin-top: 8px;
}

.stat-card .trend.up { color: var(--color-success); }

.grid-2 {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  margin-bottom: 24px;
}

.card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  overflow: hidden;
}

.card-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-title .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-success);
}

.card-header a {
  font-size: 13px;
  color: var(--color-primary);
  text-decoration: none;
  font-weight: 500;
}

.card-body {
  padding: 20px 24px;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid var(--color-border);
}

.activity-item:last-child { border-bottom: none; padding-bottom: 0; }
.activity-item:first-child { padding-top: 0; }

.activity-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.activity-icon.orange { background: var(--color-primary-light); color: var(--color-primary); }
.activity-icon.green { background: var(--color-success-light); color: var(--color-success); }
.activity-icon.pink { background: var(--color-accent-light); color: var(--color-accent); }

.activity-content { flex: 1; }
.activity-content p { font-size: 14px; color: var(--color-text); line-height: 1.5; }
.activity-content p strong { font-weight: 600; }
.activity-content span { font-size: 12px; color: var(--color-text-secondary); margin-top: 2px; display: block; }
.activity-time { font-size: 12px; color: var(--color-text-secondary); white-space: nowrap; }

.progress-item { padding: 12px 0; border-bottom: 1px solid var(--color-border); }
.progress-item:last-child { border-bottom: none; }

.progress-header { display: flex; justify-content: space-between; margin-bottom: 8px; }
.progress-label { font-size: 14px; font-weight: 500; color: var(--color-text); }
.progress-value { font-size: 13px; font-weight: 600; color: var(--color-primary); }
.progress-bar { height: 6px; background: var(--color-bg); border-radius: 3px; overflow: hidden; }
.progress-fill { height: 100%; border-radius: 3px; background: linear-gradient(90deg, var(--color-primary), var(--color-accent)); transition: width 0.5s ease; }

.quick-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 16px;
}

.qa-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  background: var(--color-bg);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: var(--transition);
  text-align: left;
}

.qa-btn:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-light);
  transform: translateY(-1px);
}

.qa-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
}

.qa-btn span {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
}

@media (max-width: 1200px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .grid-2 { grid-template-columns: 1fr; }
}
</style>
