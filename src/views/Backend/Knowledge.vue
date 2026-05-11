<template>
  <div>
    <PgaeHead title="知识文章">
      <template #buttons>
        <el-button type="primary" @click="handleEdit({})">新增</el-button>
        <el-button type="primary">编辑</el-button>
      </template>
    </PgaeHead>

    <!-- 查询表单 -->
    <TableSearch :form-item="formItem" @search="handleSearch" />

    <el-table :data="tableData" style="width: 100%; margin-top: 25px">
      <el-table-column prop="title" label="文章标题" fixed="left" width="200">
        <template #default="scope">
          <div style="display: flex; align-items: center">
            <el-icon><timer /></el-icon>
            <span>{{ scope.row.title }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="categoryId" label="分类" width="200">
        <template #default="scope">
          <div style="display: flex; align-items: center">
            <el-icon><timer /></el-icon>
            <span>{{ categoryMap[scope.row.categoryId] }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="authorName" label="作者" width="150"></el-table-column>
      <el-table-column prop="readCount" label="阅读量" width="150"></el-table-column>
      <el-table-column prop="updatedAt" label="发布时间" width="150"></el-table-column>
      <el-table-column label="操作" width="250" fixed="right">
        <template #default="scope">
          <el-button text type="primary" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button v-if="scope.row.status === 0 || scope.row.status === 2" text type="success" @click="handlePublish(scope.row)">发布</el-button>
          <el-button v-if="scope.row.status === 1" text type="danger" @click="handleUnPublish(scope.row)">下线</el-button>
          <el-button text type="danger" @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      background
      layout="total, prev, pager, next, jumper"
      style="margin-top: 25px"
      :total="pagination.total"
      @change="handlePaginationChange"
    />
    <ArticleDialog v-model:model-value="dialogVisible" :categories="categories" :current-article="currentArticle" @success="handleSuccess" />
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import PgaeHead from '@/components/PgaeHead.vue'
import TableSearch from '@/components/TableSearch.vue'
import { categoryTree, articlePage, getArticleDetail, updateArticleStatus, deleteArticle } from '@/api/admin'
import ArticleDialog from '@/components/ArticleDialog.vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 删除文章
const handleDelete = (row) => {
  ElMessageBox.confirm(`确认删除文章 ${row.title} 吗？`, 'confirm', {
    confirmButtonText: 'yes',
    cancelButtonText: 'cancel',
    type: 'error',
  })
    .then(() => {
      // 删除文章
      deleteArticle(row.id)
        .then(() => {
          ElMessage.success('删除成功')
          handleSearch()
        })
        .catch(() => {
          ElMessage.error('删除失败')
        })
    })
    .catch(() => {
      // 取消删除
      ElMessage.info('已取消删除')
    })
}

// 发布文章
const handlePublish = (row) => {
  ElMessageBox.confirm(`确认发布文章 ${row.title} 吗？`, 'confirm', {
    confirmButtonText: 'yes',
    cancelButtonText: 'cancel',
    type: 'success',
  })
    .then(() => {
      // 发布文章
      updateArticleStatus(row.id, { status: 1 })
        .then(() => {
          ElMessage.success('发布成功')
          handleSearch()
        })
        .catch(() => {
          ElMessage.error('发布失败')
        })
    })
    .catch(() => {
      // 取消发布
      ElMessage.info('已取消发布')
    })
}

// 下线文章
const handleUnPublish = (row) => {
  ElMessageBox.confirm(`确认下线文章 ${row.title} 吗？`, 'confirm', {
    confirmButtonText: 'yes',
    cancelButtonText: 'cancel',
    type: 'warning',
  })
    .then(() => {
      // 下线文章
      updateArticleStatus(row.id, { status: 2 })
        .then(() => {
          ElMessage.success('下线成功')
          handleSearch()
        })
        .catch(() => {
          ElMessage.error('下线失败')
        })
    })
    .catch(() => {
      // 取消下线
      ElMessage.info('已取消下线')
    })
}

// 当前要编辑或新增的文章
const currentArticle = ref(null)

const handleEdit = (row) => {
  if (!row.id) {
    // 新增文章
    dialogVisible.value = true
    currentArticle.value = null
  } else {
    // 编辑文章
    getArticleDetail(row.id).then((res) => {
      const {
        data: { data },
      } = res
      currentArticle.value = data
    })
  }

  dialogVisible.value = true
}

// 提交文章
const handleSuccess = () => {
  dialogVisible.value = false
  handleSearch()
}

const options = [
  {
    label: '人际关系',
    value: 4,
  },
  {
    label: '情绪管理',
    value: 3,
  },
  {
    label: '心理健康基础',
    value: 2,
  },
  {
    label: '压力缓解',
    value: 1,
  },
]

const formItem = [
  {
    comp: 'el-input',
    prop: 'title',
    label: '文章标题',
    placeholder: '请输入文章标题',
  },
  {
    comp: 'el-select',
    prop: 'categoryId',
    label: '文章分类',
    options: options,
    placeholder: '请选择文章分类',
  },
  {
    comp: 'el-select',
    prop: 'status',
    label: '文章状态',
    placeholder: '请选择文章状态',
    options: [
      {
        label: '草稿',
        value: 0,
      },
      {
        label: '已发布',
        value: 1,
      },
      {
        label: '已下线',
        value: 2,
      },
    ],
  },
]

// 分页参数
const pagination = reactive({
  currentPage: 1,
  size: 10,
  total: 0,
})

// 查询文章列表
const handleSearch = async (formData) => {
  const params = {
    ...formData,
    ...pagination,
  }
  const res = await articlePage(params)
  const {
    data: { data },
  } = res
  const { records, total } = data
  tableData.value = records
  pagination.total = total
}

const handlePaginationChange = (page) => {
  pagination.currentPage = page
  handleSearch()
}

// 分类映射
const categoryMap = reactive({})

// 分类列表
const categories = ref([])

// 列表数据
const tableData = ref([])

// 弹窗是否显示
const dialogVisible = ref(false)

onMounted(async () => {
  const res = await categoryTree()
  const {
    data: { data },
  } = res

  categories.value = data.map((item) => {
    categoryMap[item.id] = item.categoryName
    return {
      label: item.categoryName,
      value: item.id,
    }
  })

  formItem[1].options = categories.value

  // 获取列表
  handleSearch()
})
</script>
