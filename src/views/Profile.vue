<template>
  <div>
    <!-- Profile header -->
    <div class="profile-header">
      <div class="profile-avatar-wrap">
        <div class="profile-avatar">李</div>
        <button class="avatar-edit-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        </button>
      </div>
      <div class="profile-info">
        <h2>李明</h2>
        <p class="role">产品经理 · 北京</p>
        <div class="profile-tags">
          <span class="tag">🔥 产品设计</span>
          <span class="tag green">✓ 用户增长</span>
          <span class="tag pink">🎨 交互体验</span>
        </div>
        <div class="profile-actions">
          <button class="btn-primary">保存更改</button>
          <button class="btn-secondary">预览主页</button>
        </div>
      </div>
    </div>

    <!-- Stats -->
    <div class="profile-stats">
      <div v-for="s in stats" :key="s.label" class="profile-stat">
        <div class="value">{{ s.value }}</div>
        <div class="label">{{ s.label }}</div>
      </div>
    </div>

    <!-- Basic Info -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">基本信息</div>
      </div>
      <div class="card-body">
        <div class="avatar-upload">
          <div class="avatar-preview">李</div>
          <div class="avatar-upload-info">
            <h4>上传头像</h4>
            <p>支持 JPG、PNG，最大 5MB。建议使用正方形图片以获得最佳效果。</p>
            <button class="upload-btn">选择图片</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="form-group">
            <label>名字</label>
            <div class="input-wrapper">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <input type="text" value="李明" />
            </div>
          </div>
          <div class="form-group">
            <label>姓氏</label>
            <div class="input-wrapper">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <input type="text" placeholder="姓氏" />
            </div>
          </div>
          <div class="form-group">
            <label>邮箱</label>
            <div class="input-wrapper">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6L12 13 2 6"/></svg>
              <input type="email" value="liming@example.com" />
            </div>
          </div>
          <div class="form-group">
            <label>手机号 <span class="optional">（选填）</span></label>
            <div class="input-wrapper">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
              <input type="tel" value="+86 138 0013 8000" />
            </div>
          </div>
          <div class="form-group">
            <label>城市</label>
            <div class="input-wrapper">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <input type="text" value="北京" />
            </div>
          </div>
          <div class="form-group">
            <label>个人网站 <span class="optional">（选填）</span></label>
            <div class="input-wrapper">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              <input type="url" placeholder="https://yoursite.com" />
            </div>
          </div>
          <div class="form-group full">
            <label>个人简介 <span class="optional">（选填）</span></label>
            <div class="textarea-wrapper">
              <textarea>3年互联网产品经验，专注于用户增长与体验优化。曾主导多个从0到1的产品项目，善于跨部门协作和数据驱动决策。</textarea>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Skills -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">技能标签</div>
      </div>
      <div class="card-body">
        <div class="skills-wrap">
          <span v-for="s in skills" :key="s" class="skill-tag">
            {{ s }}
            <span class="remove">×</span>
          </span>
          <button class="add-skill">+ 添加技能</button>
        </div>
      </div>
    </div>

    <!-- Activity -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">最近活动</div>
      </div>
      <div class="card-body">
        <div v-for="a in activities" :key="a.time" class="activity-item">
          <div class="activity-dot"></div>
          <div class="activity-content">
            <p>{{ a.text }}</p>
            <span>{{ a.time }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const stats = [
  { value: '24', label: '参与项目' },
  { value: '156', label: '完成任务' },
  { value: '89', label: '获得好评' },
  { value: '3年', label: '工作经验' }
]

const skills = ['产品设计', '用户研究', '数据分析', 'Figma', 'Axure', '项目管理']

const activities = [
  { text: '更新了「品牌升级」项目的设计稿', time: '今天 10:32' },
  { text: '完成了「用户调研报告」，获得团队好评', time: '昨天' },
  { text: '加入了「营销自动化」项目组', time: '2天前' }
]
</script>

<style scoped>
.profile-header {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  padding: 32px;
  margin-bottom: 24px;
  display: flex;
  align-items: flex-start;
  gap: 28px;
}

.profile-avatar-wrap { position: relative; flex-shrink: 0; }

.profile-avatar {
  width: 96px;
  height: 96px;
  border-radius: 24px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 36px;
  font-weight: 700;
}

.avatar-edit-btn {
  position: absolute;
  bottom: -4px;
  right: -4px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--color-surface);
  border: 2px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition);
  box-shadow: var(--shadow-md);
}

.profile-info { flex: 1; }

.profile-info h2 { font-size: 24px; font-weight: 700; margin-bottom: 4px; }
.profile-info .role { font-size: 15px; color: var(--color-text-secondary); margin-bottom: 12px; }

.profile-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }

.tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 12px;
  background: var(--color-primary-light);
  color: var(--color-primary);
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
}

.tag.green { background: var(--color-success-light); color: var(--color-success); }
.tag.pink { background: var(--color-accent-light); color: var(--color-accent); }

.profile-actions { display: flex; gap: 10px; margin-top: 16px; }

.btn-primary {
  padding: 10px 20px;
  background: linear-gradient(135deg, var(--color-primary), #F97316);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 600;
  font-family: var(--font-sans);
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(251, 146, 60, 0.35);
  transition: var(--transition);
}

.btn-secondary {
  padding: 10px 20px;
  background: transparent;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 500;
  font-family: var(--font-sans);
  cursor: pointer;
  color: var(--color-text);
  transition: var(--transition);
}

.profile-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.profile-stat {
  background: var(--color-surface);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  padding: 20px;
  text-align: center;
}

.profile-stat .value { font-size: 26px; font-weight: 700; color: var(--color-primary); }
.profile-stat .label { font-size: 13px; color: var(--color-text-secondary); margin-top: 4px; }

.card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  margin-bottom: 24px;
  overflow: hidden;
}

.card-header {
  padding: 20px 28px;
  border-bottom: 1px solid var(--color-border);
}

.card-title { font-size: 16px; font-weight: 700; }

.card-body { padding: 28px; }

.avatar-upload {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 28px;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--color-border);
}

.avatar-preview {
  width: 80px;
  height: 80px;
  border-radius: 20px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 28px;
  font-weight: 700;
  flex-shrink: 0;
}

.avatar-upload-info h4 { font-size: 14px; font-weight: 600; margin-bottom: 4px; }
.avatar-upload-info p { font-size: 13px; color: var(--color-text-secondary); margin-bottom: 12px; }

.upload-btn {
  padding: 8px 16px;
  background: var(--color-bg);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 13px;
  font-weight: 600;
  font-family: var(--font-sans);
  cursor: pointer;
  transition: var(--transition);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-group.full { grid-column: 1 / -1; }

.form-group label { font-size: 14px; font-weight: 600; color: var(--color-text); }
.optional { font-size: 12px; font-weight: 400; color: var(--color-text-secondary); }

.input-wrapper {
  display: flex;
  align-items: center;
  background: var(--color-bg);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 0 14px;
  gap: 10px;
  transition: var(--transition);
}

.input-wrapper input {
  flex: 1;
  border: none;
  background: transparent;
  padding: 12px 0;
  font-size: 15px;
  font-family: var(--font-sans);
  color: var(--color-text);
  outline: none;
}

.input-wrapper svg { color: var(--color-text-secondary); flex-shrink: 0; }

.textarea-wrapper {
  background: var(--color-bg);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 12px 14px;
  transition: var(--transition);
}

.textarea-wrapper textarea {
  width: 100%;
  border: none;
  background: transparent;
  font-size: 15px;
  font-family: var(--font-sans);
  color: var(--color-text);
  outline: none;
  resize: vertical;
  min-height: 80px;
  line-height: 1.6;
}

.skills-wrap { display: flex; flex-wrap: wrap; gap: 8px; }

.skill-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: var(--color-bg);
  border: 1.5px solid var(--color-border);
  border-radius: 20px;
  font-size: 13px;
  color: var(--color-text);
  cursor: pointer;
  transition: var(--transition);
}

.skill-tag:hover { border-color: var(--color-primary); color: var(--color-primary); background: var(--color-primary-light); }

.skill-tag .remove {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--color-text-secondary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  cursor: pointer;
}

.add-skill {
  padding: 6px 14px;
  border: 1.5px dashed var(--color-border);
  border-radius: 20px;
  font-size: 13px;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: var(--transition);
  background: transparent;
  font-family: var(--font-sans);
}

.add-skill:hover { border-color: var(--color-primary); color: var(--color-primary); }

.activity-item {
  display: flex;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid var(--color-border);
}

.activity-item:last-child { border-bottom: none; }

.activity-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-primary);
  flex-shrink: 0;
  margin-top: 6px;
}

.activity-content { flex: 1; }
.activity-content p { font-size: 14px; color: var(--color-text); line-height: 1.5; }
.activity-content span { font-size: 12px; color: var(--color-text-secondary); }

@media (max-width: 900px) { .form-grid { grid-template-columns: 1fr; } .profile-stats { grid-template-columns: repeat(2, 1fr); } }
</style>
