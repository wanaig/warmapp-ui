<template>
  <div class="card">
    <div class="card-header">
      <div class="logo">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="20" fill="#FFF7ED"/>
          <path d="M20 8C13.373 8 8 13.373 8 20s5.373 12 12 12 12-5.373 12-12S26.627 8 20 8zm0 22c-5.514 0-10-4.486-10-10S14.486 10 20 10s10 4.486 10 10-4.486 10-10 10z" fill="#FB923C"/>
          <circle cx="20" cy="20" r="4" fill="#FB923C"/>
        </svg>
      </div>
      <h1>创建账户</h1>
      <p>已有账户？<router-link to="/login">立即登录</router-link></p>
    </div>

    <form @submit.prevent="handleRegister" novalidate>
      <div class="form-row">
        <div class="form-group">
          <label>名字</label>
          <div class="input-wrapper" :class="{ focused: firstNameFocused, error: errors.firstName }">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <input v-model="form.firstName" type="text" placeholder="名" @focus="firstNameFocused = true" @blur="firstNameFocused = false" />
          </div>
          <span class="error-text">{{ errors.firstName }}</span>
        </div>
        <div class="form-group">
          <label>姓氏</label>
          <div class="input-wrapper" :class="{ focused: lastNameFocused, error: errors.lastName }">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <input v-model="form.lastName" type="text" placeholder="姓" @focus="lastNameFocused = true" @blur="lastNameFocused = false" />
          </div>
          <span class="error-text">{{ errors.lastName }}</span>
        </div>
      </div>

      <div class="form-group">
        <label>邮箱地址</label>
        <div class="input-wrapper" :class="{ focused: emailFocused, error: errors.email }">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6L12 13 2 6"/></svg>
          <input v-model="form.email" type="email" placeholder="your@email.com" @focus="emailFocused = true" @blur="emailFocused = false" />
        </div>
        <span class="error-text">{{ errors.email }}</span>
      </div>

      <div class="form-group">
        <label>密码</label>
        <div class="input-wrapper has-suffix" :class="{ focused: passwordFocused, error: errors.password }">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <input v-model="form.password" :type="showPassword ? 'text' : 'password'" placeholder="至少 8 位，包含字母和数字" style="padding-right:44px" @focus="passwordFocused = true" @blur="passwordFocused = false" />
          <button type="button" class="toggle-password" @click="showPassword = !showPassword">
            <svg v-if="!showPassword" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
          </button>
        </div>
        <div class="strength-meter">
          <div class="strength-bar" :class="{ active: pwStrength >= 1, [strengthClass]: pwStrength >= 1 }"></div>
          <div class="strength-bar" :class="{ active: pwStrength >= 2, [strengthClass]: pwStrength >= 2 }"></div>
          <div class="strength-bar" :class="{ active: pwStrength >= 3, [strengthClass]: pwStrength >= 3 }"></div>
          <div class="strength-bar" :class="{ active: pwStrength >= 4, [strengthClass]: pwStrength >= 4 }"></div>
        </div>
        <span class="strength-label" :class="strengthClass">{{ strengthLabel }}</span>
        <span class="error-text">{{ errors.password }}</span>
      </div>

      <div class="form-group">
        <label>确认密码</label>
        <div class="input-wrapper has-suffix" :class="{ focused: confirmFocused, error: errors.confirm }">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <input v-model="form.confirmPassword" :type="showConfirm ? 'text' : 'password'" placeholder="再次输入密码" style="padding-right:44px" @focus="confirmFocused = true" @blur="confirmFocused = false" />
          <button type="button" class="toggle-password" @click="showConfirm = !showConfirm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        <span class="error-text">{{ errors.confirm }}</span>
      </div>

      <label class="checkbox-wrapper">
        <input type="checkbox" v-model="form.terms" />
        <span class="checkmark"></span>
        <span class="checkbox-label">我已阅读并同意 <router-link to="#">服务条款</router-link> 和 <router-link to="#">隐私政策</router-link></span>
      </label>

      <button type="submit" class="btn-register" :class="{ loading: isLoading }" :disabled="isLoading">
        <span v-if="!isLoading">创建账户</span>
        <span v-else class="loading-dots"><span></span><span></span><span></span></span>
      </button>

      <div class="divider"><span>或</span></div>

      <div class="social-login">
        <button type="button" class="btn-social btn-wechat">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#07C160"><path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.552.312c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348z"/></svg>
          微信注册
        </button>
        <button type="button" class="btn-social btn-github">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
          GitHub 注册
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const form = reactive({ firstName: '', lastName: '', email: '', password: '', confirmPassword: '', terms: false })
const errors = reactive({ firstName: '', lastName: '', email: '', password: '', confirm: '' })
const showPassword = ref(false)
const showConfirm = ref(false)
const emailFocused = ref(false)
const passwordFocused = ref(false)
const confirmFocused = ref(false)
const firstNameFocused = ref(false)
const lastNameFocused = ref(false)
const isLoading = ref(false)

const pwStrength = computed(() => {
  const v = form.password
  if (!v) return 0
  let s = 0
  if (v.length >= 8) s++
  if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++
  if (/\d/.test(v)) s++
  if (/[!@#$%^&*()]/.test(v)) s++
  return s
})

const strengthLabel = computed(() => ['', '很弱', '较弱', '一般', '强'][pwStrength.value] || '太短')
const strengthClass = computed(() => ['', 'weak', 'fair', 'good', 'strong'][pwStrength.value])

const validate = () => {
  let ok = true
  Object.keys(errors).forEach(k => errors[k] = '')
  if (!form.firstName) { errors.firstName = '请输入名字'; ok = false }
  if (!form.lastName) { errors.lastName = '请输入姓氏'; ok = false }
  if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { errors.email = '邮箱格式不正确'; ok = false }
  if (!form.password || form.password.length < 8) { errors.password = '密码至少 8 位'; ok = false }
  if (form.confirmPassword !== form.password) { errors.confirm = '两次密码不一致'; ok = false }
  if (!form.terms) { ok = false }
  return ok
}

const handleRegister = async () => {
  if (!validate()) return
  isLoading.value = true
  await new Promise(r => setTimeout(r, 2000))
  isLoading.value = false
  router.push('/welcome')
}
</script>

<style scoped>
.card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  padding: 48px 40px;
  width: 100%;
  max-width: 480px;
  position: relative;
  z-index: 1;
  border: 1px solid rgba(251, 146, 60, 0.08);
}

.card-header {
  text-align: center;
  margin-bottom: 32px;
}

.logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background: var(--color-primary-light);
  border-radius: 16px;
  margin: 0 auto 20px;
}

.card-header h1 {
  font-size: 26px;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 8px;
}

.card-header p {
  font-size: 15px;
  color: var(--color-text-secondary);
}

.card-header a {
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: none;
}

form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
}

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

.input-wrapper.focused {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(251, 146, 60, 0.15);
  background: #fff;
}

.input-wrapper.error {
  border-color: var(--color-error);
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.input-wrapper svg {
  color: var(--color-text-secondary);
  flex-shrink: 0;
}

.input-wrapper input {
  flex: 1;
  border: none;
  background: transparent;
  padding: 13px 0;
  font-size: 15px;
  font-family: var(--font-sans);
  color: var(--color-text);
  outline: none;
}

.input-wrapper input::placeholder {
  color: #A8A29E;
}

.has-suffix { position: relative; }
.has-suffix input { padding-right: 44px; }

.toggle-password {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-text-secondary);
  display: flex;
  align-items: center;
  transition: var(--transition);
  border-radius: 6px;
}

.toggle-password:hover {
  color: var(--color-primary);
  background: var(--color-primary-light);
}

.error-text { font-size: 12px; color: var(--color-error); }

.strength-meter {
  display: flex;
  gap: 4px;
  margin-top: 8px;
}

.strength-bar {
  flex: 1;
  height: 4px;
  border-radius: 2px;
  background: var(--color-border);
  transition: background 0.3s;
}

.strength-bar.active.weak { background: var(--color-error); }
.strength-bar.active.fair { background: #F59E0B; }
.strength-bar.active.good { background: var(--color-success); }
.strength-bar.active.strong { background: #15803D; }

.strength-label {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.strength-label.weak { color: var(--color-error); }
.strength-label.fair { color: #F59E0B; }
.strength-label.good { color: var(--color-success); }
.strength-label.strong { color: #15803D; }

.checkbox-wrapper {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
  margin: 4px 0;
}

.checkbox-wrapper input { display: none; }

.checkmark {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  margin-top: 2px;
  border: 1.5px solid var(--color-border);
  border-radius: 5px;
  background: var(--color-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.checkbox-wrapper input:checked + .checkmark {
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.checkbox-wrapper input:checked + .checkmark::after {
  content: '';
  width: 10px;
  height: 6px;
  border-left: 2px solid white;
  border-bottom: 2px solid white;
  transform: rotate(-45deg) translateY(-1px);
  display: block;
}

.checkbox-label {
  font-size: 14px;
  color: var(--color-text-secondary);
  line-height: 1.5;
}

.checkbox-label a { color: var(--color-primary); text-decoration: none; }

.btn-register {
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
  margin-top: 4px;
}

.btn-register:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(251, 146, 60, 0.45);
}

.btn-register:disabled { opacity: 0.6; cursor: not-allowed; }

.loading-dots {
  display: inline-flex;
  gap: 5px;
  align-items: center;
}

.loading-dots span {
  width: 6px;
  height: 6px;
  background: white;
  border-radius: 50%;
  animation: dot-bounce 1.4s ease-in-out infinite;
}

.loading-dots span:nth-child(2) { animation-delay: 0.2s; }
.loading-dots span:nth-child(3) { animation-delay: 0.4s; }

@keyframes dot-bounce {
  0%, 80%, 100% { transform: scale(0.8); opacity: 0.6; }
  40% { transform: scale(1.2); opacity: 1; }
}

.divider {
  display: flex;
  align-items: center;
  gap: 16px;
}

.divider::before, .divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--color-border);
}

.divider span { font-size: 13px; color: var(--color-text-secondary); }

.social-login {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.btn-social {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  background: transparent;
  font-size: 14px;
  font-weight: 500;
  font-family: var(--font-sans);
  color: var(--color-text);
  cursor: pointer;
  transition: var(--transition);
}

.btn-social:hover {
  background: var(--color-bg);
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.btn-wechat:hover { border-color: #07C160; color: #07C160; }
.btn-github:hover { border-color: #24292F; color: #24292F; }
</style>
