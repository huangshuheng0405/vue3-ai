<script setup>
import { getKnowledgeList } from '@/api/frontend'
import { Avatar, List, Platform } from '@element-plus/icons-vue'
import { dayjs } from 'element-plus'
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const bookImg = new URL('@/assets/images/book.png', import.meta.url).href
const recommendList = ref([])
// 右侧列表数据
const pagination = reactive({
  currentPage: 1,
  size: 10,
  total: 0,
})
// 右侧文章列表数据
const articleList = ref([])

onMounted(() => {
  const params = {
    sortField: 'readCount',
    sortDirection: 'desc',
    currentPage: 1,
    size: 5,
  }
  getKnowledgeList(params).then((res) => {
    const {
      data: { data },
    } = res
    recommendList.value = data.records
  })
  getArticleList()
})

// 获取文章列表
const getArticleList = () => {
  const params = {
    sortField: 'publishedAt',
    sortDirection: 'desc',
    ...pagination,
  }

  getKnowledgeList(params).then((res) => {
    const {
      data: { data },
    } = res
    articleList.value = data.records
    pagination.total = data.total
  })
}

// 获取文章封面图片
const getImage = (url) => {
  return url ? 'http://159.75.169.224:1235' + url : bookImg
}

// 分页组件改变时触发
const handleChange = (val) => {
  pagination.currentPage = val
  getArticleList()
}

// 跳转文章详情页
const goToArticleDetail = (id) => {
  router.push({
    path: '/knowledge/article/' + id,
  })
}
</script>

<template>
  <div class="knowledge-container">
    <!-- 顶部 -->
    <div class="header-section">
      <div class="header-content">
        <el-image :src="bookImg" alt="知识文章" style="width: 60px; height: 60px; margin-right: 12px" />
        <h1>知识文章</h1>
      </div>
    </div>
    <!-- 主体 -->
    <div class="content">
      <!-- 左侧菜单 -->
      <div class="recommend-section">
        <div class="section-title">推荐文章</div>
        <!-- 推荐文章列表 -->
        <div class="recommend-list">
          <div v-for="item in recommendList" :key="item.id" class="recommend-item" @click="goToArticleDetail(item.id)">
            <h4 class="title">{{ item.title }}</h4>
            <p class="read-count">
              <el-icon><Histogram /></el-icon>
              <span>阅读量：{{ item.readCount }}</span>
            </p>
          </div>
        </div>
      </div>
      <!-- 右侧文章列表 -->
      <div class="article-list">
        <div v-for="item in articleList" :key="item.id" class="article-item" @click="goToArticleDetail(item.id)">
          <el-image :src="getImage(item.coverImage)" style="width: 240px; height: 150px; margin-right: 12px" />
          <div class="info">
            <div class="title">
              <h3>{{ item.title }}</h3>
              <el-tag type="primary">{{ item.categoryName }}</el-tag>
            </div>
            <div class="read-count" style="margin-top: 10px">
              <div class="flex-box">
                <el-icon><Avatar /></el-icon>
                <span>{{ item.authorName }}</span>
              </div>
              <div class="flex-box">
                <el-icon><List /></el-icon>
                <span>{{ dayjs(item.publishedAt).format('YYYY-MM-DD') }}</span>
              </div>
            </div>
            <div class="read-count" style="margin-top: 20px">
              <div class="flex-box">
                <el-icon><Platform /></el-icon>
                <span>{{ item.readCount }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 分页组件 -->
    <div class="pagination-wrapper">
      <el-pagination
        style="margin-top: 20px"
        :page-size="pagination.size"
        :background="false"
        layout=" prev, pager, next"
        :total="pagination.total"
        @change="handleChange"
      />
    </div>
  </div>
</template>

<style scoped>
.knowledge-container {
  background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);
  .flex-box {
    display: flex;
    align-items: center;
    span {
      margin-left: 10px;
    }
  }
  .header-section {
    background: linear-gradient(135deg, #f59e0b 0%, #8b5cf6 100%);
    color: white;
    padding: 48px;
    .header-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  }
  .content {
    display: flex;
    gap: 20px;
    margin: 0 auto;
    width: 1200px;
    padding: 20px;
    .recommend-section {
      width: 280px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
      padding: 15px;
      height: 400px;
      .section-title {
        font-size: 12;
        font-weight: 600;
        color: #374151;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        gap: 5px;
      }
      .recommend-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        .recommend-item {
          border-left: 4px solid #f59e0b;
          padding-left: 10px;
          cursor: pointer;
          .read-count {
            margin-top: 15px;
            font-size: 12px;
            color: #6b7280;
            display: flex;
            align-items: center;
            gap: 10px;
          }
        }
      }
    }
    .article-list {
      flex: 1;
      .article-item {
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
        padding: 15px;
        margin-bottom: 20px;
        display: flex;
        .info {
          margin-left: 20px;
          .title {
            display: flex;
            align-items: center;
            gap: 10px;
          }
        }
      }
    }
  }
  .pagination-wrapper {
    display: flex;
    justify-content: center;
    padding-bottom: 30px;
  }
}
</style>
