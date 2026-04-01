<template>
  <div>
    <!-- Tabs -->
    <div class="tabs">
      <button v-for="t in tabs" :key="t.label" class="tab" :class="{ active: activeTab === t.label }" @click="activeTab = t.label">
        {{ t.label }}<span class="count">{{ t.count }}</span>
      </button>
    </div>

    <!-- Toolbar -->
    <div class="toolbar">
      <p>共 {{ notifications.length }} 条通知，{{ unreadCount }} 条未读</p>
      <button class="mark-read" @click="markAllRead">全部标为已读</button>
    </div>

    <!-- List -->
    <div class="notif-list">
      <div
        v-for="n in notifications"
        :key="n.id"
        class="notif-item"
        :class="{ unread: !n.read }"
        @click="n.read = true"
      >
        <div class="notif-icon" :class="n.iconColor">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" v-html="n.icon"></svg>
        </div>
        <div class="notif-body">
          <div class="notif-title" v-html="n.title"></div>
          <div class="notif-desc">{{ n.desc }}</div>
          <div class="notif-meta">
            <span class="notif-tag" :class="n.tagClass">{{ n.tag }}</span>
          </div>
        </div>
        <div class="notif-actions">
          <button @click.stop="n.read = true" v-if="!n.read" title="标为已读">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeTab = ref('全部')

const tabs = [
  { label: '全部', count: 5 },
  { label: '未读', count: 3 },
  { label: '项目', count: 2 },
  { label: '团队', count: 1 },
  { label: '系统', count: 2 }
]

const notifications = ref([
  { id: 1, read: false, title: '<strong>陈思</strong> 邀请你加入「营销自动化」项目', desc: '他希望你担任产品负责人，负责整体规划与协调', time: '10 分钟前', tag: '团队', tagClass: 'team', iconColor: 'orange', icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>' },
  { id: 2, read: false, title: '「用户调研报告」设计评审已完成', desc: '王小红 完成了所有评审意见的查看与确认', time: '2 小时前', tag: '项目', tagClass: 'project', iconColor: 'green', icon: '<polyline points="20 6 9 17 4 12"/>' },
  { id: 3, read: false, title: '<strong>张伟</strong> 上传了 12 张新素材', desc: '新素材已添加到「品牌升级」项目的资产库中', time: '3 小时前', tag: '项目', tagClass: 'project', iconColor: 'pink', icon: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>' },
  { id: 4, read: true, title: '「App 2.0 开发」项目即将到期', desc: '项目里程碑"登录功能开发"将于 3 天后截止', time: '昨天', tag: '项目', tagClass: 'project', iconColor: 'warning', icon: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>' },
  { id: 5, read: true, title: '系统更新已完成', desc: 'WarmApp 已更新至 v2.1.0，新增深色模式、通知分组等功能', time: '昨天', tag: '系统', tagClass: 'system', iconColor: 'blue', icon: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>' },
  { id: 6, read: true, title: '文件版本冲突提醒', desc: '「Q1 季度报告.docx」检测到多版本冲突，请尽快处理', time: '3 天前', tag: '系统', tagClass: 'system', iconColor: 'red', icon: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>' }
])

const unreadCount = computed(() => notifications.value.filter(n => !n.read).length)

const markAllRead = () => {
  notifications.value.forEach(n => n.read = true)
}
</script>

<style scoped>
.tabs {
  display: flex;
  gap: 4px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 4px;
  margin-bottom: 24px;
  width: fit-content;
}

.tab {
  padding: 9px 20px;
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
  gap: 8px;
}

.tab:hover { color: var(--color-text); }
.tab.active { background: var(--color-primary); color: white; }

.tab .count {
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 10px;
}

.tab.active .count { background: rgba(255,255,255,0.25); color: white; }

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.toolbar p { font-size: 14px; color: var(--color-text-secondary); }

.mark-read {
  background: none;
  border: none;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-primary);
  cursor: pointer;
  font-family: var(--font-sans);
  transition: color 0.2s;
}

.mark-read:hover { color: var(--color-primary-hover); text-decoration: underline; }

.notif-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.notif-item {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 18px 20px;
  display: flex;
  gap: 14px;
  align-items: flex-start;
  cursor: pointer;
  transition: var(--transition);
  position: relative;
}

.notif-item:hover { box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06); transform: translateY(-1px); }

.notif-item.unread { border-left: 3px solid var(--color-primary); }

.notif-item.unread::before {
  content: '';
  position: absolute;
  top: 20px;
  right: 20px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-primary);
}

.notif-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.notif-icon.orange { background: var(--color-primary-light); color: var(--color-primary); }
.notif-icon.green { background: var(--color-success-light); color: var(--color-success); }
.notif-icon.pink { background: var(--color-accent-light); color: var(--color-accent); }
.notif-icon.blue { background: #DBEAFE; color: #3B82F6; }
.notif-icon.warning { background: var(--color-warning-light); color: var(--color-warning); }
.notif-icon.red { background: #FEF2F2; color: var(--color-error); }

.notif-body { flex: 1; }

.notif-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 4px;
  line-height: 1.4;
}

.notif-title strong { font-weight: 700; }

.notif-desc {
  font-size: 13px;
  color: var(--color-text-secondary);
  line-height: 1.5;
  margin-bottom: 6px;
}

.notif-meta { display: flex; align-items: center; gap: 10px; }

.notif-tag {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 10px;
}

.notif-tag.project { background: var(--color-primary-light); color: var(--color-primary); }
.notif-tag.system { background: var(--color-bg); color: var(--color-text-secondary); border: 1px solid var(--color-border); }
.notif-tag.team { background: #EDE9FE; color: #7C3AED; }

.notif-actions {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: flex-end;
  flex-shrink: 0;
}

.notif-actions button {
  width: 30px;
  height: 30px;
  border: none;
  background: transparent;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  transition: var(--transition);
}

.notif-actions button:hover { background: var(--color-bg); color: var(--color-text); }
</style>
