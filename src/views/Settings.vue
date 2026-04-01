<template>
  <div>
    <!-- Account -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">账户</div>
        <div class="card-desc">管理账户信息和登录方式</div>
      </div>
      <div class="card-body">
        <div v-for="s in accountSettings" :key="s.label" class="setting-item">
          <div class="setting-info">
            <h4>{{ s.label }}</h4>
            <p>{{ s.desc }}</p>
          </div>
          <div v-if="s.value" class="setting-value">
            <span>{{ s.value }}</span>
            <span v-if="s.badge" class="badge" :class="s.badgeClass">{{ s.badge }}</span>
          </div>
          <button v-if="s.btn" class="btn" :class="s.btnClass">{{ s.btn }}</button>
          <div v-if="s.toggle !== undefined" class="toggle" :class="{ active: s.toggle }" @click="s.toggle = !s.toggle"></div>
        </div>
      </div>
    </div>

    <!-- Appearance -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">外观</div>
        <div class="card-desc">自定义界面外观和显示效果</div>
      </div>
      <div class="card-body">
        <div class="setting-item">
          <div class="setting-info">
            <h4>主题</h4>
            <p>选择你喜欢的外观模式</p>
          </div>
          <div class="theme-grid">
            <div v-for="t in themes" :key="t.name" class="theme-option" :class="{ active: activeTheme === t.name }" @click="activeTheme = t.name">
              <div class="theme-preview" :class="t.name"></div>
              <div class="theme-name">{{ t.label }}</div>
            </div>
          </div>
        </div>
        <div class="setting-item">
          <div class="setting-info">
            <h4>紧凑模式</h4>
            <p>减少间距，在屏幕上显示更多内容</p>
          </div>
          <div class="toggle" :class="{ active: compactMode }" @click="compactMode = !compactMode"></div>
        </div>
        <div class="setting-item">
          <div class="setting-info">
            <h4>动画效果</h4>
            <p>界面过渡和加载动画</p>
          </div>
          <div class="toggle active"></div>
        </div>
      </div>
    </div>

    <!-- Danger zone -->
    <div class="card danger-zone">
      <div class="card-header danger-header">
        <div class="card-title">危险区域</div>
        <div class="card-desc">以下操作不可逆，请谨慎操作</div>
      </div>
      <div class="card-body">
        <div class="setting-item">
          <div class="setting-info">
            <h4>注销账户</h4>
            <p>永久删除账户及所有数据，此操作无法撤销</p>
          </div>
          <button class="btn btn-danger">注销账户</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const themes = [
  { name: 'warm', label: '温暖' },
  { name: 'cool', label: '清凉' },
  { name: 'dark', label: '深色' }
]

const activeTheme = ref('warm')
const compactMode = ref(false)

const accountSettings = [
  { label: '邮箱地址', desc: '用于登录和接收重要通知', value: 'liming@example.com', badge: '已验证', badgeClass: 'success', btn: '更改密码' },
  { label: '双因素认证', desc: '启用后登录需要输入手机验证码', toggle: false },
  { label: '关联账户', desc: '使用微信或 GitHub 快速登录', btn: '绑定' }
]
</script>

<style scoped>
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

.card-title { font-size: 16px; font-weight: 700; margin-bottom: 4px; }
.card-desc { font-size: 13px; color: var(--color-text-secondary); }

.danger-header { background: #FEF2F2; border-bottom-color: #FECACA; }
.danger-zone { border-color: #FCA5A5; }

.card-body { padding: 24px 28px; }

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 0;
  border-bottom: 1px solid var(--color-border);
}

.setting-item:last-child { border-bottom: none; padding-bottom: 0; }
.setting-item:first-child { padding-top: 0; }

.setting-info { flex: 1; margin-right: 20px; }
.setting-info h4 { font-size: 14px; font-weight: 600; margin-bottom: 3px; }
.setting-info p { font-size: 13px; color: var(--color-text-secondary); line-height: 1.4; }

.setting-value {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-right: 16px;
  font-size: 14px;
  color: var(--color-text-secondary);
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.badge.success { background: var(--color-success-light); color: var(--color-success); }

.btn {
  padding: 9px 18px;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 600;
  font-family: var(--font-sans);
  cursor: pointer;
  transition: var(--transition);
}

.btn-outline {
  background: transparent;
  border: 1.5px solid var(--color-border);
  color: var(--color-text);
}

.btn-danger {
  background: transparent;
  border: 1.5px solid #FCA5A5;
  color: var(--color-error);
}

.btn-danger:hover { background: #FEF2F2; border-color: var(--color-error); }

.toggle {
  width: 46px;
  height: 24px;
  background: var(--color-border);
  border-radius: 12px;
  position: relative;
  cursor: pointer;
  transition: background 0.2s;
  flex-shrink: 0;
}

.toggle.active { background: var(--color-primary); }

.toggle::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px;
  height: 20px;
  background: white;
  border-radius: 50%;
  transition: transform 0.2s;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
}

.toggle.active::after { transform: translateX(22px); }

.theme-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  min-width: 280px;
}

.theme-option {
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 12px;
  cursor: pointer;
  transition: var(--transition);
}

.theme-option:hover { border-color: var(--color-primary); }
.theme-option.active { border-color: var(--color-primary); background: var(--color-primary-light); }

.theme-preview {
  height: 48px;
  border-radius: 6px;
  margin-bottom: 8px;
}

.theme-preview.warm { background: linear-gradient(135deg, #FED7AA, #FBCFE8); }
.theme-preview.cool { background: linear-gradient(135deg, #BAE6FD, #C7D2FE); }
.theme-preview.dark { background: linear-gradient(135deg, #374151, #1F2937); }

.theme-name { font-size: 13px; font-weight: 600; text-align: center; }
.theme-option.active .theme-name { color: var(--color-primary); }
</style>
