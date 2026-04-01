<template>
  <div class="card">
    <!-- Step indicator -->
    <div class="steps">
      <div v-for="(s, i) in steps" :key="i" class="step" :class="{ active: step === i + 1, done: step > i + 1 }">
        <div class="step-dot"></div>
        <span>{{ s }}</span>
      </div>
    </div>

    <!-- Step 1: Email -->
    <div v-if="step === 1" class="step-content">
      <div class="icon-box">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FB923C" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
      </div>
      <h1>找回密码</h1>
      <p>输入您的注册邮箱，我们会发送验证码帮助您重置密码</p>
      <div class="form-group">
        <label>邮箱地址</label>
        <div class="input-wrapper" :class="{ focused: emailFocused, error: emailError }">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6L12 13 2 6"/></svg>
          <input v-model="email" type="email" placeholder="your@email.com" @focus="emailFocused = true" @blur="emailFocused = false" />
        </div>
        <span class="error-text" v-if="emailError">{{ emailError }}</span>
      </div>
      <button class="btn-submit" @click="sendCode">发送验证码</button>
    </div>

    <!-- Step 2: Verify -->
    <div v-if="step === 2" class="step-content">
      <div class="icon-box">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FB923C" stroke-width="2"><path d="M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5"/><path d="M22 10.5H8v-5"/><path d="M18 2l4 4-4 4"/></svg>
      </div>
      <h1>输入验证码</h1>
      <p>验证码已发送至 <strong>{{ email }}</strong><br/>请在下方输入 6 位验证码</p>
      <div class="form-group">
        <label>验证码</label>
        <div class="code-row">
          <div class="input-wrapper" :class="{ error: codeError }">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <input v-model="code" type="text" placeholder="6位数字" maxlength="6" />
          </div>
          <button class="btn-code" :disabled="countdown > 0" @click="resendCode">
            {{ countdown > 0 ? countdown + '秒后重发' : '重新发送' }}
          </button>
        </div>
        <span class="error-text" v-if="codeError">{{ codeError }}</span>
      </div>
      <button class="btn-submit" @click="verifyCode">验证</button>
    </div>

    <!-- Step 3: New Password -->
    <div v-if="step === 3" class="step-content">
      <div class="icon-box">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FB923C" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
      </div>
      <h1>设置新密码</h1>
      <p>请设置您的新密码，建议使用强密码以保护账户安全</p>
      <div class="form-group">
        <label>新密码</label>
        <div class="input-wrapper" :class="{ error: pwdError }">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <input v-model="password" type="password" placeholder="至少 8 位" />
        </div>
        <span class="error-text" v-if="pwdError">{{ pwdError }}</span>
      </div>
      <div class="form-group">
        <label>确认新密码</label>
        <div class="input-wrapper" :class="{ error: confirmError }">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <input v-model="confirmPassword" type="password" placeholder="再次输入新密码" />
        </div>
        <span class="error-text" v-if="confirmError">{{ confirmError }}</span>
      </div>
      <button class="btn-submit" @click="resetPassword">确认重置</button>
    </div>

    <!-- Success -->
    <div v-if="step === 4" class="step-content">
      <div class="icon-box" style="background:#DCFCE7">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      </div>
      <h1>密码重置成功！</h1>
      <p>您的密码已成功更新，请使用新密码登录</p>
      <router-link to="/login" class="btn-submit">立即登录</router-link>
    </div>

    <router-link to="/login" class="back-link">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
      返回登录
    </router-link>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const step = ref(1)
const steps = ['填写邮箱', '验证码', '重置密码']
const email = ref('')
const emailFocused = ref(false)
const emailError = ref('')
const code = ref('')
const codeError = ref('')
const password = ref('')
const pwdError = ref('')
const confirmPassword = ref('')
const confirmError = ref('')
const countdown = ref(0)
let countdownTimer = null

const sendCode = () => {
  emailError.value = ''
  if (!email.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    emailError.value = '请输入有效的邮箱地址'
    return
  }
  step.value = 2
  countdown.value = 60
  countdownTimer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) clearInterval(countdownTimer)
  }, 1000)
}

const resendCode = () => {
  countdown.value = 60
}

const verifyCode = () => {
  codeError.value = ''
  if (!code.value || code.value.length !== 6) {
    codeError.value = '请输入6位验证码'
    return
  }
  step.value = 3
}

const resetPassword = () => {
  pwdError.value = ''
  confirmError.value = ''
  let ok = true
  if (!password.value || password.value.length < 8) { pwdError.value = '密码至少8位'; ok = false }
  if (confirmPassword.value !== password.value) { confirmError.value = '两次密码不一致'; ok = false }
  if (!ok) return
  step.value = 4
}
</script>

<style scoped>
.card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  padding: 48px 40px;
  width: 100%;
  max-width: 440px;
  position: relative;
  z-index: 1;
  border: 1px solid rgba(251, 146, 60, 0.08);
  text-align: center;
}

.steps {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 36px;
}

.step {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--color-text-secondary);
}

.step.active { color: var(--color-primary); font-weight: 600; }
.step.done { color: var(--color-success); }

.step-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-border);
}

.step.active .step-dot { background: var(--color-primary); }
.step.done .step-dot { background: var(--color-success); }

.step-line {
  width: 24px;
  height: 1px;
  background: var(--color-border);
}

.step-content { margin-bottom: 24px; }

.icon-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  background: var(--color-primary-light);
  border-radius: 20px;
  margin-bottom: 24px;
}

h1 {
  font-size: 26px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 12px;
}

p {
  font-size: 15px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: 32px;
}

p strong { color: var(--color-text); font-weight: 600; }

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 20px;
  text-align: left;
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

.input-wrapper.error { border-color: var(--color-error); }

.input-wrapper input {
  flex: 1;
  border: none;
  background: transparent;
  padding: 14px 0;
  font-size: 15px;
  font-family: var(--font-sans);
  color: var(--color-text);
  outline: none;
}

.input-wrapper input::placeholder { color: #A8A29E; }
.input-wrapper svg { color: var(--color-text-secondary); flex-shrink: 0; }

.error-text { font-size: 12px; color: var(--color-error); }

.code-row {
  display: flex;
  gap: 12px;
}

.code-row .input-wrapper { flex: 1; }

.btn-code {
  padding: 0 16px;
  background: transparent;
  border: 1.5px solid var(--color-primary);
  color: var(--color-primary);
  border-radius: var(--radius-md);
  font-size: 13px;
  font-weight: 600;
  font-family: var(--font-sans);
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: var(--transition);
}

.btn-code:hover:not(:disabled) { background: var(--color-primary-light); }
.btn-code:disabled { opacity: 0.5; cursor: not-allowed; }

.btn-submit {
  display: block;
  width: 100%;
  padding: 15px;
  margin-top: 8px;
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
}

.btn-submit:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(251, 146, 60, 0.45); }

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 24px;
  font-size: 14px;
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color 0.2s;
}

.back-link:hover { color: var(--color-primary); }
.back-link svg { transition: transform 0.2s; }
.back-link:hover svg { transform: translateX(-3px); }
</style>
