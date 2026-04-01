// 共享登录状态
import { ref } from 'vue'

const isLoggedIn = ref(false)

export function useAuth() {
  const login = () => {
    isLoggedIn.value = true
  }

  const logout = () => {
    isLoggedIn.value = false
  }

  return { isLoggedIn, login, logout }
}
