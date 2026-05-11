<template>
  <el-aside :width="sidebarWidth">
    <el-menu default-active="2" class="menu-style" :collapse="isCollapsed" :collapse-transition="false" :style="{ width: sidebarWidth }">
      <div class="brand">
        <el-image :style="brandIconStyle" :src="iconUrl" alt="logo" />
        <div v-show="!isCollapsed" class="info-card">
          <h1 class="brand-title">心理健康AI助手</h1>
          <p class="brand-subtitle">管理后台</p>
        </div>
      </div>
      <el-menu-item v-for="item in backendMenuRoutes" :key="item.path" :index="item.path" @click="selectMenu">
        <el-icon><component :is="item.meta.icon" /></el-icon>
        <span>{{ item.meta.title }}</span>
      </el-menu-item>
    </el-menu>
  </el-aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/admin'
import { hasRole } from '@/utils/auth'

const adminStore = useAdminStore()

const router = useRouter()

const iconUrl = new URL('@/assets/images/机器人.png', import.meta.url).href

const isCollapsed = computed(() => adminStore.isCollapsed)

const backendMenuRoutes = computed(() => {
  const backend = router.options.routes.find((r) => r.path === '/back')
  const children = backend?.children ?? []
  return children.filter((r) => !r.meta?.hidden && hasRole(r.meta?.roles))
})

// 折叠后的宽度
const sidebarCollapsedWidth = '64px'
const sidebarExpandedWidth = '264px'
const sidebarWidth = computed(() => (isCollapsed.value ? sidebarCollapsedWidth : sidebarExpandedWidth))

// 折叠后取消logo的margin-right
const brandIconStyle = computed(() => ({
  width: '50px',
  height: '50px',
  marginRight: isCollapsed.value ? '0' : '10px',
}))

const selectMenu = (menuItem) => {
  const index = typeof menuItem === 'string' ? menuItem : menuItem?.index
  if (!index) return
  router.push(`/back/${index}`)
}
</script>

<style scoped lang="scss">
.menu-style {
  height: 100%;
  .brand {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 9.5px;
    background-color: #fff;
    border-bottom: 3px solid #e5e7eb;

    .info-card {
      .brand-title {
        font-size: 20px;
        font-weight: bold;
        margin-bottom: 5px;
        color: #1f2937;
      }
      .brand-subtitle {
        font-size: 14px;
        font-weight: normal;
        color: #909399;
      }
    }
  }
}
</style>
