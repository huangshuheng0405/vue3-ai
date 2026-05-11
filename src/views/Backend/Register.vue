<template>
  <div class="container">
    <div class="title">
      <div class="title-text">
        <h2>创建你的账户</h2>
        <p>请填写注册信息</p>
      </div>
    </div>
    <div class="form-container">
      <el-form ref="submitFormRef" :model="formData" :rules="rules">
        <el-form-item label="用户名或邮箱" prop="username" label-position="top">
          <el-input v-model="formData.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email" label-position="top">
          <el-input v-model="formData.email" placeholder="请输入邮箱（可选）" />
        </el-form-item>
        <el-form-item label="昵称" prop="nickname" label-position="top">
          <el-input v-model="formData.nickname" placeholder="请输入昵称（可选）" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone" label-position="top">
          <el-input v-model="formData.phone" placeholder="请输入手机号（可选）" />
        </el-form-item>
        <el-form-item label="密码" prop="password" label-position="top">
          <el-input v-model="formData.password" placeholder="请输入密码" type="password" show-password />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword" label-position="top">
          <el-input v-model="formData.confirmPassword" placeholder="请确认密码" type="password" show-password />
        </el-form-item>
        <el-button type="primary" class="btn" @click="handleSubmit(submitFormRef)">注册</el-button>
        <div class="footer">
          <p>已有账号？</p>
          <el-link type="primary" size="small" @click="() => router.push({ name: 'Login' })"> 去登录 </el-link>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { register } from '@/api/frontend'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

const router = useRouter()

const submitFormRef = ref(null)

// 表单提交
const handleSubmit = (formEl) => {
  formEl.validate((valid) => {
    if (valid) {
      // 提交表单数据
      register(formData.value).then((res) => {
        console.log(res)
        const { data } = res
        if (data.code === 'BUSINESS_ERROR' || data.code === '-1') {
          ElMessage.error(data.msg)
        } else {
          ElMessage.success('注册成功')
          // router.push({ name: 'Login' })
          submitFormRef.value.resetFields()
        }
      })
    } else {
      console.log('表单校验失败')
    }
  })
}

const formData = ref({
  username: '',
  email: '',
  nickname: '',
  phone: '',
  password: '',
  confirmPassword: '',
  gender: 1,
  userType: 1,
})

const rules = reactive({
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  confirmPassword: [{ required: true, message: '请确认密码', trigger: 'blur' }],
  email: [{ required: true, message: '请输入邮箱', trigger: 'blur' }],
})
</script>

<style scoped>
.container {
  width: 384px;
  .flex-box {
    display: flex;
    align-items: center;
  }
  .title {
    .title-text {
      text-align: center;
      h2 {
        font-size: 36px;
        margin-bottom: 10px;
      }
      p {
        font-size: 18px;
        color: #6b7280;
      }
    }
  }
  .form-container {
    margin-top: 30px;
    .btn {
      margin-top: 40px;
      width: 100%;
    }
    .footer {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
      margin-top: 16px;
    }
  }
}
</style>
