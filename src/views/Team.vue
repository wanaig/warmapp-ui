<template>
  <div>
    <!-- Stats -->
    <div class="team-stats">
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

    <div class="grid-2">
      <!-- Members -->
      <div>
        <!-- Dept filter -->
        <div class="dept-filter">
          <button v-for="d in depts" :key="d" class="dept-btn" :class="{ active: activeDept === d }" @click="activeDept = d">{{ d }}</button>
        </div>

        <!-- Members grid -->
        <div class="members-grid">
          <div v-for="m in members" :key="m.name" class="member-card">
            <div style="position:relative">
              <img class="member-avatar" :src="m.avatar" :alt="m.name" />
              <div class="online-dot" :style="m.online ? '' : 'background:#E5E7EB;border-color:#E5E7EB'"></div>
            </div>
            <div class="member-name">{{ m.name }}</div>
            <div class="member-role">{{ m.role }}</div>
            <div class="member-tags">
              <span class="member-tag primary">{{ m.dept }}</span>
              <span v-if="m.tag" class="member-tag">{{ m.tag }}</span>
            </div>
            <div class="member-stats">
              <div class="member-stat"><div class="val">{{ m.projects }}</div><div class="lbl">项目</div></div>
              <div class="member-stat"><div class="val">{{ m.rate }}</div><div class="lbl">完成率</div></div>
            </div>
            <div class="member-actions">
              <button class="msg-btn">发消息</button>
              <button class="view-btn">查看</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Right column -->
      <div>
        <!-- Invite card -->
        <div class="invite-card">
          <h3>邀请新成员</h3>
          <p>复制链接或输入邮箱地址，快速邀请团队成员加入</p>
          <div class="invite-link">
            <input type="text" value="https://warmapp.com/join/abc123" readonly />
            <button @click="copyLink">复制</button>
          </div>
          <button class="btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            发送邀请
          </button>
        </div>

        <!-- Pending invites -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">待确认邀请</div>
            <span class="subtitle">3 个</span>
          </div>
          <div class="card-body">
            <div v-for="p in pending" :key="p.email" class="pending-item">
              <div class="pending-email">
                <strong>{{ p.email }}</strong><br/>
                <span>{{ p.dept }} · {{ p.sent }}</span>
              </div>
              <div class="pending-actions">
                <button class="pending-btn accept" @click="p.accepted = true">接受</button>
                <button class="pending-btn decline">拒绝</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Roles -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">权限角色</div>
          </div>
          <div class="card-body">
            <div v-for="r in roles" :key="r.name" class="role-card">
              <div class="role-icon" :class="r.iconClass">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" v-html="r.icon"></svg>
              </div>
              <div class="role-info">
                <h4>{{ r.name }}</h4>
                <p>{{ r.desc }}</p>
              </div>
              <div class="role-count">{{ r.count }}</div>
            </div>
          </div>
        </div>

        <!-- Recent activity -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">最近动态</div>
          </div>
          <div class="card-body">
            <div v-for="a in activity" :key="a.time" class="activity-item">
              <img v-if="a.avatar" class="activity-avatar" :src="a.avatar" />
              <div v-else class="activity-avatar no-img">{{ a.name[0] }}</div>
              <div class="activity-text"><strong>{{ a.name }}</strong> {{ a.text }}</div>
              <span class="activity-time">{{ a.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeDept = '全部'

const depts = ['全部', '产品部', '设计部', '研发部', '市场部']

const stats = [
  { label: '总成员', value: '18', color: 'orange', icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
  { label: '在线', value: '12', color: 'green', icon: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 1 0-16 0"/>' },
  { label: '活跃项目', value: '6', color: 'pink', icon: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>' },
  { label: '待处理', value: '3', color: 'blue', icon: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>' }
]

const members = [
  { name: '陈思', role: '产品负责人', dept: '产品部', tag: '负责人', avatar: 'https://i.pravatar.cc/144?img=1', projects: 5, rate: '89%', online: true },
  { name: '王小红', role: '高级设计师', dept: '设计部', tag: 'UI/UX', avatar: 'https://i.pravatar.cc/144?img=5', projects: 3, rate: '95%', online: true },
  { name: '张伟', role: '前端工程师', dept: '研发部', tag: 'React', avatar: 'https://i.pravatar.cc/144?img=8', projects: 4, rate: '78%', online: true },
  { name: '李明', role: '产品经理', dept: '产品部', tag: '策略', avatar: null, projects: 6, rate: '85%', online: true },
  { name: '刘洋', role: '后端工程师', dept: '研发部', tag: 'Node.js', avatar: 'https://i.pravatar.cc/144?img=12', projects: 3, rate: '72%', online: false },
  { name: '赵雪', role: '市场经理', dept: '市场部', tag: '增长', avatar: 'https://i.pravatar.cc/144?img=16', projects: 2, rate: '91%', online: true }
]

const pending = ref([
  { email: 'zhangsan@example.com', dept: '产品部', sent: '3天前发送', accepted: false },
  { email: 'lisi@example.com', dept: '设计部', sent: '1天前发送', accepted: false },
  { email: 'wangwu@example.com', dept: '研发部', sent: '2小时前发送', accepted: false }
])

const roles = [
  { name: '所有者', desc: '拥有所有权限，可管理团队设置', count: '1人', iconClass: 'owner', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' },
  { name: '管理员', desc: '管理成员、项目和大部分设置', count: '2人', iconClass: 'admin', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' },
  { name: '成员', desc: '可以创建和编辑项目内容', count: '12人', iconClass: 'member', icon: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>' },
  { name: '访客', desc: '只读权限，可查看内容', count: '3人', iconClass: 'guest', icon: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><line x1="12" y1="16" x2="12.01" y2="16"/>' }
]

const activity = [
  { name: '王小红', avatar: 'https://i.pravatar.cc/64?img=5', text: '加入了设计部', time: '10分钟前' },
  { name: '刘洋', avatar: 'https://i.pravatar.cc/64?img=12', text: '被任命为研发部管理员', time: '昨天' },
  { name: '张伟', avatar: null, text: '离开了「营销自动化」项目', time: '2天前' },
  { name: '赵雪', avatar: 'https://i.pravatar.cc/64?img=16', text: '邀请 san@example.com 加入团队', time: '3天前' }
]

const copyLink = () => {
  navigator.clipboard.writeText('https://warmapp.com/join/abc123')
}
</script>

<style scoped>
.team-stats {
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

.grid-2 {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
}

.dept-filter {
  display: flex;
  gap: 6px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.dept-btn {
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

.dept-btn:hover { border-color: var(--color-primary); color: var(--color-primary); }
.dept-btn.active { background: var(--color-primary); border-color: var(--color-primary); color: white; }

.members-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.member-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: var(--transition);
  cursor: pointer;
}

.member-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
}

.member-avatar {
  width: 72px;
  height: 72px;
  border-radius: 20px;
  object-fit: cover;
  margin-bottom: 14px;
  border: 3px solid var(--color-primary-light);
}

.online-dot {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-success);
  border: 2px solid white;
}

.member-name { font-size: 16px; font-weight: 700; margin-bottom: 4px; }
.member-role { font-size: 13px; color: var(--color-text-secondary); margin-bottom: 12px; }

.member-tags { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; margin-bottom: 14px; }
.member-tag { padding: 3px 10px; background: var(--color-bg); border: 1px solid var(--color-border); border-radius: 20px; font-size: 11px; color: var(--color-text-secondary); }
.member-tag.primary { background: var(--color-primary-light); color: var(--color-primary); border-color: transparent; }

.member-stats { display: flex; gap: 20px; padding-top: 14px; border-top: 1px solid var(--color-border); width: 100%; justify-content: center; }
.member-stat { text-align: center; }
.member-stat .val { font-size: 15px; font-weight: 700; }
.member-stat .lbl { font-size: 11px; color: var(--color-text-secondary); }

.member-actions { display: flex; gap: 8px; margin-top: 12px; width: 100%; justify-content: center; }
.member-actions button { flex: 1; padding: 8px; border-radius: var(--radius-sm); font-size: 13px; font-weight: 600; cursor: pointer; transition: var(--transition); font-family: var(--font-sans); }

.msg-btn { background: var(--color-primary-light); color: var(--color-primary); border: none; }
.msg-btn:hover { background: var(--color-primary); color: white; }
.view-btn { background: transparent; border: 1.5px solid var(--color-border); color: var(--color-text-secondary); }
.view-btn:hover { border-color: var(--color-primary); color: var(--color-primary); }

/* Invite card */
.invite-card {
  background: linear-gradient(135deg, var(--color-primary-light), var(--color-accent-light));
  border: 1.5px solid rgba(251, 146, 60, 0.2);
  border-radius: var(--radius-lg);
  padding: 24px;
  text-align: center;
  margin-bottom: 24px;
}

.invite-card h3 { font-size: 17px; font-weight: 700; margin-bottom: 8px; }
.invite-card p { font-size: 13px; color: var(--color-text-secondary); margin-bottom: 16px; line-height: 1.5; }

.invite-link {
  display: flex;
  align-items: center;
  gap: 8px;
  background: white;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 10px 14px;
  margin-bottom: 12px;
}

.invite-link input { flex: 1; border: none; background: transparent; font-size: 13px; font-family: var(--font-sans); color: var(--color-text); outline: none; }
.invite-link button { background: none; border: none; cursor: pointer; color: var(--color-primary); font-size: 13px; font-weight: 600; font-family: var(--font-sans); }

.btn-primary {
  width: 100%;
  padding: 10px;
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
  justify-content: center;
  gap: 6px;
  box-shadow: 0 4px 14px rgba(251, 146, 60, 0.35);
  transition: var(--transition);
}

/* Cards */
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: 24px;
}

.card-header {
  padding: 18px 24px;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-title { font-size: 16px; font-weight: 700; }
.subtitle { font-size: 13px; color: var(--color-text-secondary); }

.card-body { padding: 20px 24px; }

.pending-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid var(--color-border);
}

.pending-item:last-child { border-bottom: none; }

.pending-email { flex: 1; font-size: 14px; }
.pending-email strong { color: var(--color-text); font-weight: 600; }
.pending-email span { font-size: 12px; color: var(--color-text-secondary); }

.pending-actions { display: flex; gap: 8px; }

.pending-btn {
  padding: 6px 14px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  font-family: var(--font-sans);
}

.accept { background: var(--color-success-light); color: var(--color-success); border: none; }
.accept:hover { background: var(--color-success); color: white; }
.decline { background: transparent; border: 1.5px solid var(--color-border); color: var(--color-text-secondary); }
.decline:hover { border-color: var(--color-error); color: var(--color-error); }

.role-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid var(--color-border);
}

.role-card:last-child { border-bottom: none; padding-bottom: 0; }

.role-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.role-icon.owner { background: var(--color-warning-light); color: var(--color-warning); }
.role-icon.admin { background: #EDE9FE; color: #7C3AED; }
.role-icon.member { background: var(--color-primary-light); color: var(--color-primary); }
.role-icon.guest { background: var(--color-bg); border: 1px solid var(--color-border); color: var(--color-text-secondary); }

.role-info { flex: 1; }
.role-info h4 { font-size: 14px; font-weight: 700; margin-bottom: 2px; }
.role-info p { font-size: 13px; color: var(--color-text-secondary); }

.role-count { font-size: 14px; font-weight: 700; color: var(--color-text-secondary); }

.activity-item {
  display: flex;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border);
  align-items: center;
}

.activity-item:last-child { border-bottom: none; }

.activity-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.activity-avatar.no-img {
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  font-weight: 700;
}

.activity-text { flex: 1; font-size: 13px; color: var(--color-text-secondary); line-height: 1.5; }
.activity-text strong { color: var(--color-text); font-weight: 600; }
.activity-time { font-size: 12px; color: var(--color-text-secondary); white-space: nowrap; }

@media (max-width: 1100px) { .grid-2 { grid-template-columns: 1fr; } .members-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 900px) { .team-stats { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .members-grid { grid-template-columns: 1fr; } }
</style>
