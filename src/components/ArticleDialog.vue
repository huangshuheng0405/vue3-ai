<template>
  <el-dialog
    v-model="dialogVisible"
    :title="isEdit ? '编辑文章' : '新增文章'"
    width="50%"
    @close="handleClose"
  >
    <el-form ref="formRef" :model="formData" :rules="rules" label-width="120px">
      <el-form-item label="标题" prop="title">
        <el-input
          v-model="formData.title"
          placeholder="请输入文章标题"
          maxlength="50"
          show-word-limit
          clearable
        />
      </el-form-item>
      <el-form-item label="所属分类" prop="categoryId">
        <el-select
          v-model="formData.categoryId"
          placeholder="请选择文章分类"
          :options="props.categories"
          clearable
        >
          <el-option
            v-for="item in props.categories"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="文章摘要" prop="summary">
        <el-input
          v-model="formData.summary"
          type="textarea"
          placeholder="请输入文章摘要"
          maxlength="1000"
          show-word-limit
          :rows="4"
        />
      </el-form-item>
      <el-form-item label="标签" prop="tags">
        <el-select
          v-model="formData.tagArray"
          multiple
          placeholder="请输入标签"
          filterable
          allow-create
          style="width: 100%"
        >
          <el-option v-for="item in commonTags" :key="item" :label="item" :value="item">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="封面图片">
        <div class="cover-upload">
          <el-image v-if="imageUrl" class="cover-image" :src="imageUrl" alt="封面图片" />
          <el-upload
            class="avatar-uploader"
            :before-upload="beforeUpload"
            :http-request="handleUploadRequest"
            :show-file-list="false"
            accept="image/*"
          >
            <div v-if="!imageUrl" class="cover-placehold">
              <p>点击上传封面图片</p>
            </div>
            <div v-else class="cover-actions">
              <el-button type="primary" size="mini">重新上传</el-button>
              <el-button type="danger" size="mini" @click.stop="handleRemoveImage">
                删除图片
              </el-button>
            </div>
          </el-upload>
        </div>
      </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <RichTextEditor
          v-model="formData.content"
          placeholder="请输入文章内容,支持富文本格式,可以使用加粗、斜体、列表、标题来丰富内容"
          :max-char-count="5000"
          min-height="400px"
          @change="handleContentChange"
          @created="handleEditorCreated"
        />
      </el-form-item>
    </el-form>
    <div v-if="btnPreview">
      <h3 style="margin-bottom: 20px">内容预览</h3>
      <div v-html="formData.content"></div>
    </div>
    <template #footer>
      <el-button @click="btnPreview = !btnPreview">{{
        btnPreview ? '隐藏预览' : '预览效果'
      }}</el-button>
      <el-button type="danger" @click="handleClose">取消</el-button>
      <el-button type="primary" :loading="loading" @click="handleSubmit">
        {{ isEdit ? '提交编辑' : '提交新增' }}
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed, reactive, nextTick, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { uploadFile } from '@/api/admin'
import { fileBaseUrl } from '@/config/index'
import RichTextEditor from './RichTextEditor.vue'
import { createArticle, updateArticle } from '@/api/admin'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  categories: {
    type: Array,
    default: () => [],
  },
  currentArticle: {
    type: Object,
    default: null,
  },
})

// 监听currentArticle数据变化
watch(
  () => props.currentArticle,
  (newVal) => {
    if (newVal) {
      nextTick(() => {
        Object.assign(formData, newVal)
        // 使用现有id
        businessId.value = newVal.id
        // 封面的url
        imageUrl.value = fileBaseUrl + newVal.coverImage
      })
    }
  },
)

const isEdit = computed(() => !!props.currentArticle?.id)

const emit = defineEmits(['update:modelValue', 'success'])

const dialogVisible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})

// 表单数据
const formData = reactive({
  title: '',
  content: '',
  coverImage: '',
  categoryId: '',
  summary: '',
  tagArray: [],
  id: '',
})

// 校验规则
const rules = reactive({
  title: [{ required: true, message: '请输入文章标题', trigger: 'blur' }],
  categoryId: [{ required: true, message: '请选择文章分类', trigger: 'change' }],
  content: [
    { required: true, message: '请输入文章内容', trigger: 'blur' },
    { max: 5000, message: '文章内容不能超过 5000 个字符', trigger: 'blur' },
  ],
})

const commonTags = [
  '情绪管理',
  '焦虑',
  '抑郁',
  '压力',
  '睡眠',
  '冥想',
  '正念',
  '放松',
  '心理健康',
  '自我成长',
  '人际关系',
  '工作压力',
  '学习方法',
  '生活技巧',
]

// 上传
const imageUrl = ref('')
const beforeUpload = (file) => {
  console.log('🚀 ~ beforeUpload ~ file:', file)
  // 上传前校验文件类型
  const isImage = file.type.startsWith('image/')
  const isLt5M = file.size / 1024 / 1024 < 5
  if (!isImage) {
    ElMessage.error('请上传图片')
    return false
  }
  if (!isLt5M) {
    ElMessage.error('图片大小不能超过 5MB')
    return false
  }
  return true
}

const businessId = ref(null)
// 上传请求
const handleUploadRequest = async ({ file }) => {
  // UUID生成
  businessId.value = crypto.randomUUID()

  const res = await uploadFile(file, {
    businessId: businessId.value,
  })
  console.log('🚀 ~ handleUploadRequest ~ res:', res)

  const {
    data: { data },
  } = res

  // 拼接完整的图片URL
  imageUrl.value = fileBaseUrl + data.filePath
  formData.coverImage = data.filePath
}

// 删除图片
const handleRemoveImage = () => {
  imageUrl.value = ''
  formData.coverImage = ''
}

// 富文本
const handleContentChange = (data) => {
  console.log('🚀 ~ handleContentChange ~ data:', data)
  formData.content = data.html
}

const editorInstance = ref(null)
const handleEditorCreated = (editor) => {
  editorInstance.value = editor
  if (formData.content && editor) {
    nextTick(() => {
      editor.setHtml(formData.content)
    })
  }
}

const formRef = ref()
const loading = ref(false)
const btnPreview = ref(false)

// 关闭弹窗
const handleClose = () => {
  // 重置表单
  formRef.value.resetFields()
  // 重置businessId
  businessId.value = null
  // 重置图片url
  imageUrl.value = ''
  // 删除图片
  handleRemoveImage()
  // 重置标签
  formData.tagArray = []
  emit('update:modelValue', false)
}

// 提交
const handleSubmit = () => {
  formRef.value.validate((valid, fields) => {
    if (valid) {
      loading.value = true

      console.log('🚀 ~ handleSubmit ~ formData:', formData)
      const submitData = {
        ...formData,
        tags: formData.tagArray.join(','),
      }
      delete submitData.tagArray

      if (!isEdit.value) {
        submitData.id = businessId.value
        createArticle(submitData).then((res) => {
          loading.value = false
          ElMessage.success('文章创建成功')
          handleClose()
          emit('success')
        })
      } else {
        // 更新文章
        updateArticle(props.currentArticle.id, submitData).then((res) => {
          loading.value = false
          ElMessage.success('文章更新成功')
          handleClose()
          emit('success')
        })
      }
    }
  })
}
</script>

<style scoped lang="scss">
.cover-placehold {
  height: 120px;
  width: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8b949e;
  background: #f6f8fa;
}
.cover-image {
  height: 120px;
  width: 200px;
}

.cover-actions {
  display: flex;
  gap: 8px;
}
</style>
