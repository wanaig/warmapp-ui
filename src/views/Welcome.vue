<template>
  <div class="card">
    <div class="success-icon">
      <div class="circle">
        <div class="check">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
      </div>
      <div class="confetti" ref="confetti"></div>
    </div>

    <h1>欢迎加入！🎉</h1>
    <p>您的账户已成功创建，立即开始探索全部功能吧</p>

    <div class="stats">
      <div class="stat">
        <div class="stat-value">500+</div>
        <div class="stat-label">精选功能</div>
      </div>
      <div class="stat">
        <div class="stat-value">24h</div>
        <div class="stat-label">专家支持</div>
      </div>
      <div class="stat">
        <div class="stat-value">100%</div>
        <div class="stat-label">数据安全</div>
      </div>
    </div>

    <div class="features">
      <div v-for="f in features" :key="f.title" class="feature">
        <div class="feature-icon" :class="f.color">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" v-html="f.icon"></svg>
        </div>
        <div class="feature-text">
          <h3>{{ f.title }}</h3>
          <p>{{ f.desc }}</p>
        </div>
      </div>
    </div>

    <router-link to="/dashboard" class="btn-primary">开始探索 →</router-link>
    <router-link to="/login" class="btn-secondary">已有账户？立即登录</router-link>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

const features = [
  { title: '快速上手', desc: '智能引导，5分钟熟悉全部功能', color: 'orange', icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>' },
  { title: '团队协作', desc: '邀请成员，实时协同更高效', color: 'pink', icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
  { title: '隐私保护', desc: '端到端加密，数据仅属于您', color: 'green', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>' }
]

onMounted(() => {
  const el = document.querySelector('.confetti')
  const colors = ['#FB923C', '#F472B6', '#22C55E', '#38BDF8', '#FBBF24']
  for (let i = 0; i < 20; i++) {
    const dot = document.createElement('span')
    dot.style.left = Math.random() * 100 + '%'
    dot.style.top = Math.random() * 100 + '%'
    dot.style.background = colors[Math.floor(Math.random() * colors.length)]
    dot.style.animationDelay = (0.6 + Math.random() * 0.5) + 's'
    el.appendChild(dot)
  }
})
</script>

<style scoped>
.card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  padding: 56px 48px;
  width: 100%;
  max-width: 520px;
  position: relative;
  z-index: 1;
  border: 1px solid rgba(251, 146, 60, 0.08);
  text-align: center;
  animation: card-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

@keyframes card-in {
  from { opacity: 0; transform: scale(0.9) translateY(20px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}

.success-icon {
  position: relative;
  display: inline-block;
  margin: 0 auto 32px;
}

.success-icon .circle {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: var(--color-success-light);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both;
}

@keyframes pop { from { transform: scale(0); } to { transform: scale(1); } }

.success-icon .check {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--color-success);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: draw-check 0.4s ease 0.5s both;
}

@keyframes draw-check { from { opacity: 0; transform: scale(0.5); } to { opacity: 1; transform: scale(1); } }

.confetti {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: 50%;
  pointer-events: none;
}

.confetti span {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  animation: confetti-fall 1s ease 0.6s forwards;
  opacity: 0;
}

@keyframes confetti-fall {
  0% { opacity: 1; transform: translateY(0) rotate(0deg); }
  100% { opacity: 0; transform: translateY(-120px) rotate(720deg); }
}

h1 {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 12px;
}

p {
  font-size: 15px;
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin-bottom: 36px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 36px;
  padding: 20px;
  background: var(--color-bg);
  border-radius: var(--radius-md);
}

.stat { text-align: center; }

.stat-value {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-primary);
}

.stat-label {
  font-size: 12px;
  color: var(--color-text-secondary);
  margin-top: 2px;
}

.features {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 36px;
  text-align: left;
}

.feature {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  background: var(--color-bg);
  border-radius: var(--radius-md);
  transition: var(--transition);
}

.feature:hover {
  background: var(--color-primary-light);
  transform: translateX(4px);
}

.feature-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.feature-icon.orange { background: var(--color-primary-light); color: var(--color-primary); }
.feature-icon.pink { background: var(--color-accent-light); color: var(--color-accent); }
.feature-icon.green { background: var(--color-success-light); color: var(--color-success); }

.feature-text h3 { font-size: 14px; font-weight: 600; color: var(--color-text); margin-bottom: 2px; }
.feature-text p { font-size: 13px; color: var(--color-text-secondary); }

.btn-primary {
  display: block;
  width: 100%;
  padding: 15px;
  background: linear-gradient(135deg, var(--color-primary) 0%, #F97316 100%);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-size: 16px;
  font-weight: 600;
  font-family: var(--font-sans);
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(251, 146, 60, 0.35);
  transition: var(--transition);
  text-decoration: none;
  text-align: center;
  margin-bottom: 12px;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(251, 146, 60, 0.45);
}

.btn-secondary {
  display: block;
  width: 100%;
  padding: 14px;
  background: transparent;
  border: 1.5px solid var(--color-border);
  color: var(--color-text-secondary);
  border-radius: var(--radius-md);
  font-size: 15px;
  font-weight: 500;
  font-family: var(--font-sans);
  cursor: pointer;
  transition: var(--transition);
  text-decoration: none;
  text-align: center;
}

.btn-secondary:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  background: var(--color-primary-light);
}
</style>
