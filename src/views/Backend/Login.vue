<template>
  <div class="container">
    <div class="title">
      <div class="back-home" style="display: flex; align-items: center; gap: 2px">
        <el-link type="primary" size="small" @click="() => router.push({ name: 'Home' })">
          <el-icon style="margin-top: 2px"><Back /></el-icon>返回首页</el-link
        >
      </div>
      <div class="title-text">
        <h2>登录你的账户</h2>
        <p>请输入你的登录信息</p>
      </div>
    </div>
    <div class="form-container">
      <el-form ref="ruleFormRef" :model="formData" :rules="rules" label-position="top">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="formData.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="formData.password" placeholder="请输入密码" type="password" show-password size="large" />
        </el-form-item>
        <el-form-item>
          <el-button class="btn" type="primary" size="large" @click="submitForm(ruleFormRef)">登录</el-button>
        </el-form-item>
      </el-form>
      <div class="footer">
        <p>还没有账号？</p>
        <el-link type="primary" size="small" @click="() => router.push({ name: 'Register' })"> 去注册 </el-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '@/api/admin'
import { ElMessage } from 'element-plus'

const router = useRouter()

const ruleFormRef = ref()

const formData = reactive({
  username: '',
  password: '',
})

const rules = ref({
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
})

const submitForm = async (formEl) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      login(formData).then((res) => {
        if (res.data.code === 'BUSINESS_ERROR') {
          ElMessage.error(res.data.msg)
          return
        }
        const {
          data: { data },
        } = res
        if (!data.token) return ElMessage.error('登录失败')
        // 保存token和用户信息
        ElMessage.success('登录成功')
        localStorage.setItem('token', data.token)
        localStorage.setItem('userInfo', JSON.stringify(data.userInfo))
        if (data.userInfo.userType === 2) {
          router.push({ name: 'Dashboard' })
        } else {
          router.push({ name: 'Knowledge' })
        }
      })
    }
  })
}
</script>

<style scoped lang="scss">
.container {
  width: 384px;
  .title {
    .back-home {
      margin-bottom: 60px;
    }
    .title-text {
      text-align: center;
      h2 {
        font-size: 36px;
        font-weight: bold;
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
      text-align: center;
      margin-top: 30px;
    }
  }
}
</style>
