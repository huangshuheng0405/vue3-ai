<template>
  <div class="frontend-layout">
    <div class="navbar-container">
      <div class="brand-section">
        <el-image style="width: 50px; height: 50px" :src="brandLogo" class="brand-logo"></el-image>
        <h1 class="brand-name">心理健康AI助手</h1>
      </div>
      <div class="nav-section">
        <RouterLink to="/" class="nav-link">首页</RouterLink>
        <RouterLink v-if="isLogin" to="/consultation" class="nav-link">AI咨询</RouterLink>
        <RouterLink v-if="isLogin" to="/emotional-diary" class="nav-link">情绪日记</RouterLink>
        <RouterLink to="/knowledge" class="nav-link">知识库</RouterLink>
        <el-button v-if="isLogin" size="medium" type="danger" class="logout-btn" @click="handleLogout">退出登录</el-button>
        <template v-else>
          <RouterLink to="/auth/login" class="nav-link">登录</RouterLink>
          <RouterLink to="/auth/register" class="nav-link">
            <el-button size="medium" type="primary">注册</el-button>
          </RouterLink>
        </template>
      </div>
    </div>
    <div class="main-content">
      <RouterView />
    </div>
    <div class="footer-container">
      <div class="footer-bottom">
        <p>copy; 2026 心理健康AI助手, All rights reserved.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { logout } from '@/api/admin'
import { useRouter } from 'vue-router'

const router = useRouter()

const brandLogo = new URL('@/assets/images/机器人.png', import.meta.url).href

// 用户端 退出登录
const handleLogout = () => {
  logout().then(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    // 跳转到登录页
    window.location.href = '/auth/login'
  })
}

const isLogin = ref(false)

onMounted(() => {
  isLogin.value = localStorage.getItem('token') !== null
})
</script>

<style scoped lang="scss">
.frontend-layout {
  background-color: #fff;
  .navbar-container {
    max-width: 1200px;
    height: 100%;
    margin: 0 auto;
    padding: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .brand-section {
      display: flex;
      align-items: center;
      .brand-name {
        margin-left: 10px;
        font-size: 24px;
        font-weight: 600;
        color: #333;
      }
    }
    .nav-section {
      display: flex;
      align-items: center;
      gap: 40px;
      .nav-link {
        color: #4b5563;
        font-size: 16px;
        font-weight: 500;
        &:hover {
          color: #4a90e2;
        }
      }
    }
  }

  .footer-container {
    background: #1f2937;
    color: white;
    padding: 15px 0;
    margin-top: auto;
    .footer-bottom {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 10px;
      text-align: center;
    }
  }
}
</style>
