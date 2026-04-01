<template>
  <div class="card">
    <div class="error-illustration">
      <div class="error-number">404</div>
      <div class="error-icon">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#FB923C" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"/>
          <path d="M16 19a7 7 0 1 1-3.5-6.36"/>
          <circle cx="17.5" cy="6.5" r="1" fill="#FB923C" stroke="none"/>
        </svg>
      </div>
    </div>

    <h1>页面走丢了 🐾</h1>
    <p>看起来你访问的页面已经搬家了，或者根本不存在。<br/>别担心，让我们带你回到首页。</p>

    <div class="suggestions">
      <router-link v-for="s in suggestions" :key="s.label" :to="s.to" class="suggestion">{{ s.label }}</router-link>
    </div>

    <router-link to="/dashboard" class="btn-primary">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
      返回首页
    </router-link>
  </div>
</template>

<script setup>
const suggestions = [
  { label: '🏠 首页', to: '/dashboard' },
  { label: '🚀 产品介绍', to: '/' },
  { label: '🔐 登录', to: '/login' },
  { label: '👤 个人资料', to: '/profile' }
]
</script>

<style scoped>
.card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  padding: 56px 48px;
  width: 100%;
  max-width: 500px;
  position: relative;
  z-index: 1;
  border: 1px solid rgba(251, 146, 60, 0.08);
  text-align: center;
}

.error-illustration {
  position: relative;
  display: inline-block;
  margin-bottom: 40px;
}

.error-number {
  font-size: clamp(100px, 20vw, 160px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -8px;
  background: linear-gradient(135deg, var(--color-primary) 30%, var(--color-accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  opacity: 0.15;
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 0;
}

.error-icon {
  position: relative;
  z-index: 1;
  width: 120px;
  height: 120px;
  background: var(--color-surface);
  border-radius: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);
  border: 1px solid var(--color-border);
}

h1 {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 12px;
}

p {
  font-size: 16px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: 36px;
}

.suggestions {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 32px;
}

.suggestion {
  padding: 8px 16px;
  background: var(--color-surface);
  border: 1.5px solid var(--color-border);
  border-radius: 20px;
  font-size: 13px;
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: var(--transition);
}

.suggestion:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  background: var(--color-primary-light);
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 28px;
  background: linear-gradient(135deg, var(--color-primary), #F97316);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-size: 15px;
  font-weight: 600;
  font-family: var(--font-sans);
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(251, 146, 60, 0.35);
  transition: var(--transition);
  text-decoration: none;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(251, 146, 60, 0.45);
}
</style>
