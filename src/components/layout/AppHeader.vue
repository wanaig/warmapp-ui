<template>
  <header class="header">
    <div class="header-left">
      <h1 class="page-title">{{ pageTitle }}</h1>
      <div class="breadcrumb">
        <router-link to="/dashboard">首页</router-link>
        <span>/</span>
        <span>{{ pageTitle }}</span>
      </div>
    </div>
    <div class="header-right">
      <!-- Search -->
      <div class="search-bar" :class="{ focused: searchFocused }" @click="focusSearch">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A8A29E" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
        </svg>
        <input ref="searchInput" v-model="search" type="text" placeholder="搜索…" @focus="searchFocused = true" @blur="searchFocused = false" />
      </div>
      <!-- Actions -->
      <button class="header-btn" title="通知">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const search = ref('')
const searchFocused = ref(false)
const searchInput = ref(null)

const focusSearch = () => searchInput.value?.focus()

const routeTitleMap = {
  '/dashboard': '概览',
  '/projects': '项目',
  '/team': '团队',
  '/profile': '个人资料',
  '/settings': '设置',
  '/notifications': '通知中心'
}

const pageTitle = computed(() => routeTitleMap[route.path] || '')
</script>

<style scoped>
.header {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  padding: 0 32px;
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 50;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.page-title {
  font-size: 18px;
  font-weight: 700;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--color-text-secondary);
}

.breadcrumb a {
  color: var(--color-primary);
  font-weight: 500;
  text-decoration: none;
}

.breadcrumb a:hover {
  text-decoration: underline;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--color-bg);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 0 14px;
  width: 220px;
  transition: var(--transition);
  cursor: text;
}

.search-bar.focused {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(251, 146, 60, 0.12);
  background: white;
}

.search-bar input {
  flex: 1;
  border: none;
  background: transparent;
  padding: 10px 0;
  font-size: 14px;
  font-family: var(--font-sans);
  color: var(--color-text);
  outline: none;
}

.search-bar input::placeholder {
  color: #A8A29E;
}

.header-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  transition: var(--transition);
}

.header-btn:hover {
  background: var(--color-bg);
  color: var(--color-text);
}
</style>
