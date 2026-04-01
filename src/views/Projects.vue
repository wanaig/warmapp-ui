<template>
  <div>
    <!-- Stats row -->
    <div class="stats-row">
      <div v-for="s in stats" :key="s.label" class="stat-card">
        <div class="icon" :class="s.color">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" v-html="s.icon"></svg>
        </div>
        <div class="stat-info">
          <div class="value">{{ s.value }}</div>
          <div class="label">{{ s.label }}</div>
        </div>
      </div>
    </div>

    <!-- Tabs + Filters -->
    <div class="tab-bar">
      <div class="tabs">
        <button v-for="t in tabs" :key="t.label" class="tab" :class="{ active: activeTab === t.label }" @click="activeTab = t.label">
          {{ t.label }} <span class="count">({{ t.count }})</span>
        </button>
      </div>
      <div class="tab-bar-right">
        <div class="filter-row">
          <button v-for="f in filters" :key="f" class="filter-btn" :class="{ active: activeFilter === f }" @click="activeFilter = f">{{ f }}</button>
        </div>
        <div class="view-toggle">
          <button class="view-btn" :class="{ active: view === 'grid' }" @click="view = 'grid'">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          </button>
          <button class="view-btn" :class="{ active: view === 'list' }" @click="view = 'list'">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Projects grid -->
    <div v-if="view === 'grid'" class="projects-grid">
      <div v-for="p in projects" :key="p.title" class="project-card">
        <div class="project-cover" :style="p.coverStyle || `background: ${p.bg}`">
          <div class="cover-overlay"></div>
          <div class="project-status-badge" :class="p.statusClass">{{ p.status }}</div>
        </div>
        <div class="project-body">
          <div class="project-title">{{ p.title }}</div>
          <div class="project-desc">{{ p.desc }}</div>
          <div class="project-meta">
            <div class="project-avatars">
              <img v-for="(img, i) in p.avatars" :key="i" :src="img" :style="{ zIndex: p.avatars.length - i }" />
            </div>
            <div class="project-progress-wrap">
              <div class="project-progress-bar"><div class="project-progress-fill" :style="{ width: p.progress + '%' }"></div></div>
              <span class="project-progress-text">{{ p.progress }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Projects list -->
    <div v-else class="projects-list">
      <div v-for="p in projects" :key="p.title" class="project-list-item">
        <div class="project-list-color" :style="`background: ${p.bg}`"></div>
        <div class="project-list-info">
          <div class="project-list-title">{{ p.title }}</div>
          <div class="project-list-desc">{{ p.desc }}</div>
        </div>
        <div class="project-list-meta">
          <div class="project-list-members">
            <img v-for="(img, i) in p.avatars" :key="i" :src="img" />
          </div>
          <div class="project-list-stat"><div class="val">{{ p.progress }}%</div><div class="lbl">进度</div></div>
          <div class="project-list-stat"><div class="val">18</div><div class="lbl">任务</div></div>
          <span class="project-list-date">{{ p.deadline }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const view = ref('grid')
const activeTab = '全部'
const activeFilter = '全部类型'

const tabs = [
  { label: '全部', count: 12 },
  { label: '进行中', count: 8 },
  { label: '已完成', count: 3 },
  { label: '已暂停', count: 1 }
]

const filters = ['全部类型', '产品设计', '开发', '市场']

const stats = [
  { label: '总项目数', value: '12', color: 'orange', icon: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>' },
  { label: '进行中', value: '8', color: 'green', icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>' },
  { label: '已完成', value: '3', color: 'pink', icon: '<polyline points="20 6 9 17 4 12"/>' },
  { label: '已延期', value: '1', color: 'blue', icon: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>' }
]

const projects = [
  { title: '品牌视觉升级', desc: '全面更新品牌视觉系统，包括 Logo、色彩、字体、图标等核心元素', progress: 78, avatars: ['https://i.pravatar.cc/56?img=1', 'https://i.pravatar.cc/56?img=5', 'https://i.pravatar.cc/56?img=8'], status: '进行中', statusClass: 'active', bg: 'linear-gradient(135deg, #667eea, #764ba2)', deadline: '3月15日截止' },
  { title: 'App 2.0 开发', desc: '基于新设计规范的 App 重构，提升性能与用户体验', progress: 52, avatars: ['https://i.pravatar.cc/56?img=3', 'https://i.pravatar.cc/56?img=9', 'https://i.pravatar.cc/56?img=12'], status: '进行中', statusClass: 'active', bg: 'linear-gradient(135deg, #f093fb, #f5576c)', deadline: '3月20日截止' },
  { title: '用户增长策略', desc: 'Q2 季度用户增长方案，包含拉新、促活、留存全链路优化', progress: 91, avatars: ['https://i.pravatar.cc/56?img=11', 'https://i.pravatar.cc/56?img=15'], status: '进行中', statusClass: 'active', bg: 'linear-gradient(135deg, #11998e, #38ef7d)', deadline: '3月20日截止' },
  { title: '营销自动化', desc: '搭建自动化营销体系，提升转化率与用户生命周期价值', progress: 15, avatars: ['https://i.pravatar.cc/56?img=7', 'https://i.pravatar.cc/56?img=16', 'https://i.pravatar.cc/56?img=22'], status: '规划中', statusClass: 'planning', bg: 'linear-gradient(135deg, #FC5C7D, #6A82FB)', deadline: '4月1日截止' },
  { title: '数据看板搭建', desc: '整合各业务线数据源，构建实时业务监控与分析看板', progress: 34, avatars: ['https://i.pravatar.cc/56?img=20', 'https://i.pravatar.cc/56?img=25'], status: '已暂停', statusClass: 'on-hold', bg: 'linear-gradient(135deg, #f093fb, #f5576c)', deadline: '4月10日截止' },
  { title: '国际化扩展', desc: '产品多语言适配与海外市场本地化方案落地', progress: 62, avatars: ['https://i.pravatar.cc/56?img=4', 'https://i.pravatar.cc/56?img=13'], status: '进行中', statusClass: 'active', bg: 'linear-gradient(135deg, #667eea, #764ba2)', deadline: '4月15日截止' }
]
</script>

<style scoped>
.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 28px;
}

.stat-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon.orange { background: var(--color-primary-light); color: var(--color-primary); }
.icon.green { background: var(--color-success-light); color: var(--color-success); }
.icon.pink { background: var(--color-accent-light); color: var(--color-accent); }
.icon.blue { background: #DBEAFE; color: #3B82F6; }

.stat-info .value { font-size: 22px; font-weight: 700; }
.stat-info .label { font-size: 13px; color: var(--color-text-secondary); }

.tab-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 12px;
}

.tabs {
  display: flex;
  gap: 4px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 4px;
}

.tab {
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  color: var(--color-text-secondary);
  border: none;
  background: transparent;
  font-family: var(--font-sans);
  display: flex;
  align-items: center;
  gap: 6px;
}

.tab:hover { color: var(--color-text); }
.tab.active { background: var(--color-primary); color: white; }
.tab .count { font-size: 12px; opacity: 0.8; }

.tab-bar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-row {
  display: flex;
  gap: 6px;
}

.filter-btn {
  padding: 6px 14px;
  border: 1.5px solid var(--color-border);
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  background: transparent;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: var(--transition);
  font-family: var(--font-sans);
}

.filter-btn:hover { border-color: var(--color-primary); color: var(--color-primary); }
.filter-btn.active { background: var(--color-primary); border-color: var(--color-primary); color: white; }

.view-toggle { display: flex; gap: 4px; }

.view-btn {
  width: 36px;
  height: 36px;
  border: 1.5px solid var(--color-border);
  background: transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  transition: var(--transition);
}

.view-btn:hover { border-color: var(--color-primary); color: var(--color-primary); }
.view-btn.active { background: var(--color-primary); border-color: var(--color-primary); color: white; }

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 28px;
}

.project-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: var(--transition);
  cursor: pointer;
}

.project-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
}

.project-cover {
  height: 100px;
  position: relative;
  overflow: hidden;
}

.cover-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 40%, rgba(0, 0, 0, 0.4));
}

.project-status-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
}

.project-status-badge.active { background: var(--color-success-light); color: var(--color-success); }
.project-status-badge.planning { background: #DBEAFE; color: #3B82F6; }
.project-status-badge.on-hold { background: var(--color-warning-light); color: var(--color-warning); }

.project-body { padding: 20px; }

.project-title { font-size: 16px; font-weight: 700; margin-bottom: 6px; color: var(--color-text); }
.project-desc { font-size: 13px; color: var(--color-text-secondary); line-height: 1.5; margin-bottom: 16px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

.project-meta { display: flex; align-items: center; justify-content: space-between; }

.project-avatars { display: flex; }
.project-avatars img { width: 28px; height: 28px; border-radius: 50%; border: 2px solid white; margin-left: -8px; object-fit: cover; }
.project-avatars img:first-child { margin-left: 0; }

.project-progress-wrap { display: flex; align-items: center; gap: 8px; }
.project-progress-bar { width: 60px; height: 5px; background: var(--color-border); border-radius: 3px; overflow: hidden; }
.project-progress-fill { height: 100%; background: var(--color-primary); border-radius: 3px; }
.project-progress-text { font-size: 12px; font-weight: 600; color: var(--color-primary); }

/* List view */
.projects-list { display: flex; flex-direction: column; gap: 10px; }

.project-list-item {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 18px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: var(--transition);
}

.project-list-item:hover { box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06); transform: translateX(2px); }

.project-list-color { width: 6px; height: 48px; border-radius: 3px; flex-shrink: 0; }
.project-list-info { flex: 1; }
.project-list-title { font-size: 15px; font-weight: 700; margin-bottom: 3px; }
.project-list-desc { font-size: 13px; color: var(--color-text-secondary); }

.project-list-meta { display: flex; align-items: center; gap: 20px; flex-shrink: 0; }
.project-list-members { display: flex; align-items: center; gap: 8px; }
.project-list-members img { width: 28px; height: 28px; border-radius: 50%; border: 2px solid white; object-fit: cover; }
.project-list-stat { text-align: center; }
.project-list-stat .val { font-size: 15px; font-weight: 700; }
.project-list-stat .lbl { font-size: 11px; color: var(--color-text-secondary); }
.project-list-date { font-size: 12px; color: var(--color-text-secondary); white-space: nowrap; }

@media (max-width: 1100px) { .projects-grid { grid-template-columns: repeat(2, 1fr); } .stats-row { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .projects-grid { grid-template-columns: 1fr; } }
</style>
