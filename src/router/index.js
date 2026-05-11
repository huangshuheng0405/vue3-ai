import { createRouter, createWebHistory } from 'vue-router'
import BackendLayout from '@/components/BackendLayout.vue'
import { clearAuth, getToken, getUserInfo, hasRole } from '@/utils/auth'

const backendRouter = [
  {
    path: '/back',
    name: 'BackendLayout',
    component: BackendLayout,
    redirect: '/back/dashboard',
    meta: {
      requiresAuth: true,
      roles: [2],
    },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Backend/Dashboard.vue'),
        meta: {
          title: '数据分析',
          icon: 'PieChart',
          requiresAuth: true,
          roles: [2],
        },
      },
      {
        path: 'knowledge',
        name: 'Knowledge',
        component: () => import('@/views/Backend/Knowledge.vue'),
        meta: {
          title: '知识文章',
          icon: 'ChatLineSquare',
          requiresAuth: true,
          roles: [2],
        },
      },
      {
        path: 'consultation',
        name: 'Consultation',
        component: () => import('@/views/Backend/Consultations.vue'),
        meta: {
          title: '咨询记录',
          icon: 'Message',
          requiresAuth: true,
          roles: [2],
        },
      },
      {
        path: 'emotional',
        name: 'Emotional',
        component: () => import('@/views/Backend/Emotional.vue'),
        meta: {
          title: '情绪日志',
          icon: 'User',
          requiresAuth: true,
          roles: [2],
        },
      },
    ],
  },
  {
    path: '/auth',
    component: () => import('@/components/AuthLayout.vue'),
    redirect: '/auth/login',
    meta: {
      public: true,
    },
    children: [
      {
        path: 'login',
        name: 'Login',
        component: () => import('@/views/Backend/Login.vue'),
        meta: {
          title: '登录',
          icon: 'Login',
          public: true,
        },
      },
      {
        path: 'register',
        name: 'Register',
        component: () => import('@/views/Backend/Register.vue'),
        meta: {
          title: '注册',
          icon: 'UserAdd',
          public: true,
        },
      },
    ],
  },
]

const frontendRouter = [
  {
    path: '/',
    name: 'FrontendLayout',
    component: () => import('@/components/FrontendLayout.vue'),
    meta: {
      public: true,
    },
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/Frontend/Home.vue'),
        meta: {
          title: '首页',
          icon: 'Home',
          public: true,
        },
      },
      {
        path: 'consultation',
        name: 'FrontConsultation',
        component: () => import('@/views/Frontend/Consultation.vue'),
        meta: {
          title: '咨询记录',
          icon: 'Message',
          public: true,
        },
      },
      {
        path: 'emotional-diary',
        name: 'FrontEmotional',
        component: () => import('@/views/Frontend/EmotionDiary.vue'),
        meta: {
          title: '情绪日志',
          icon: 'User',
          public: true,
        },
      },
      {
        path: 'knowledge',
        name: 'FrontKnowledge',
        component: () => import('@/views/Frontend/Knowledge.vue'),
        meta: {
          title: '知识文章',
          icon: 'ChatLineSquare',
          public: true,
        },
      },
      {
        path: 'knowledge/article/:id',
        component: () => import('@/views/Frontend/ArticleDetail.vue'),
        props: true,
        meta: {
          title: '知识文章详情',
          icon: 'ChatLineSquare',
          public: true,
        },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes: [...backendRouter, ...frontendRouter],
})

// 路由前置守卫
router.beforeEach((to, _from, next) => {
  if (to.meta?.title) document.title = String(to.meta.title)

  const token = getToken()
  const userInfo = getUserInfo()
  const userType = userInfo?.userType

  const isAuthRoute = to.path.startsWith('/auth')
  const requiresAuth = Boolean(to.meta?.requiresAuth) || to.path.startsWith('/back')
  const roles = to.meta?.roles
  const isPublic = Boolean(to.meta?.public)

  if (isAuthRoute) {
    if (!token) return next()
    if (userType === 2) return next({ path: '/back/dashboard' })
    return next({ path: '/' })
  }

  if (isPublic) return next()
  if (!requiresAuth) return next()

  if (!token) return next({ name: 'Login', query: { redirect: to.fullPath } })

  if (!userInfo) {
    clearAuth()
    return next({ name: 'Login', query: { redirect: to.fullPath } })
  }

  if (!hasRole(roles)) {
    if (userType === 2) return next({ path: '/back/dashboard' })
    return next({ path: '/' })
  }

  return next()
})

export default router
