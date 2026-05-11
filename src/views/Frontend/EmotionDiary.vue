<script setup>
import { reactive, ref } from 'vue'
import { dayjs } from 'element-plus'
import { addEmotionDiary } from '@/api/frontend'
import { ElMessage } from 'element-plus'

const likeIcon = new URL('@/assets/images/like.png', import.meta.url).href

const diaryForm = reactive({
  diaryDate: dayjs().format('YYYY-MM-DD'),
  moodScore: null,
  dominantEmotion: '',
  emotionTriggers: '',
  diaryContent: '',
  sleepQuality: null,
  stressLevel: null,
})

const emotionStatus = ['绝望崩溃', '消沉抑郁', '焦虑烦躁', '低落不悦', '平静淡然', '轻松惬意', '愉悦舒心', '欢欣满足', '兴奋欣喜', '极致幸福']

// 情绪选项
const emotionOptions = [
  { name: '开心', url: new URL('@/assets/images/开心.png', import.meta.url).href },
  { name: '平静', url: new URL('@/assets/images/平静.png', import.meta.url).href },
  { name: '焦虑', url: new URL('@/assets/images/焦虑.png', import.meta.url).href },
  { name: '悲伤', url: new URL('@/assets/images/悲伤.png', import.meta.url).href },
  { name: '兴奋', url: new URL('@/assets/images/兴奋.png', import.meta.url).href },
  { name: '疲惫', url: new URL('@/assets/images/疲惫.png', import.meta.url).href },
  { name: '惊讶', url: new URL('@/assets/images/惊讶.png', import.meta.url).href },
  { name: '困惑', url: new URL('@/assets/images/困惑.png', import.meta.url).href },
]

// 选择情绪
const selectEmotion = (emotion) => {
  diaryForm.dominantEmotion = emotion
}

// 重置表单
const resetForm = () => {
  diaryForm.modeScore = null
  diaryForm.dominantEmotion = ''
  diaryForm.emotionTriggers = ''
  diaryForm.diaryContent = ''
  diaryForm.sleepQuality = null
  diaryForm.stressLevel = null
}

/**
 * 验证表单数据
 * @returns {boolean} 如果表单数据有效则返回 true，否则返回 false
 */
const validateForm = () => {
  if (!diaryForm.moodScore) {
    ElMessage.error('请选择情绪评分')
    return false
  }
  if (!diaryForm.dominantEmotion) {
    ElMessage.error('请选择主要情绪')
    return false
  }
  if (!diaryForm.emotionTriggers) {
    ElMessage.error('请输入情绪触发因素')
    return false
  }
  if (!diaryForm.diaryContent) {
    ElMessage.error('请输入今日感想')
    return false
  }
  if (!diaryForm.sleepQuality) {
    ElMessage.error('请选择睡眠质量')
    return false
  }
  if (!diaryForm.stressLevel) {
    ElMessage.error('请选择压力等级')
    return false
  }
  return true
}

// 提交表单
const submitForm = () => {
  if (!validateForm()) {
    return
  }

  console.log('提交表单数据:', diaryForm)
  addEmotionDiary(diaryForm)
    .then(() => {
      ElMessage.success('提交成功')
      resetForm()
    })
    .catch(() => {
      ElMessage.error('提交失败')
    })
}
</script>

<template>
  <div class="emotionDiary-container">
    <div class="header-section">
      <div class="header-content">
        <el-image :src="likeIcon" alt="like" style="width: 60px; height: 60px" />
        <h1>情感日记</h1>
      </div>
    </div>
    <div class="content">
      <!-- 情绪评分 -->
      <div class="diary-card">
        <div class="title">今日情绪评分</div>
        <div class="section">
          <p>您今天的情绪状态如何:(1-10分)</p>
          <div class="rate">
            <el-rate v-model="diaryForm.moodScore" :texts="emotionStatus" :max="10" show-text size="large" />
          </div>
        </div>
      </div>
      <!-- 主要情绪 -->
      <div class="diary-card">
        <div class="title">主要情绪</div>
        <div class="emotion-grid">
          <div
            v-for="emotion in emotionOptions"
            :key="emotion.name"
            class="emotion-card"
            :class="{ selected: emotion.name === diaryForm.dominantEmotion }"
            @click="selectEmotion(emotion.name)"
          >
            <el-image :src="emotion.url" alt="emotion" style="width: 50px; height: 50px" />
            <div class="emotion-name">{{ emotion.name }}</div>
          </div>
        </div>
      </div>
      <!-- 详细记录 -->
      <div class="diary-card">
        <div class="title">详细记录</div>
        <div class="detail-form">
          <div class="form-group">
            <div class="form-label">情绪触发因素</div>
            <el-input
              v-model="diaryForm.emotionTriggers"
              placeholder="请输入情绪触发因素"
              type="textarea"
              :rows="3"
              maxlength="1000"
              show-word-limit
            />
          </div>
          <div class="form-group">
            <div class="form-label">今日感想</div>
            <el-input v-model="diaryForm.diaryContent" placeholder="请输入今日感想" type="textarea" :rows="5" maxlength="2000" show-word-limit />
          </div>
          <!-- 生活指标选择 -->
          <div class="life-indicators">
            <div class="indicator-group">
              <div class="form-label">睡眠质量</div>
              <el-select v-model="diaryForm.sleepQuality" placeholder="请选择睡眠质量">
                <el-option label="很差" value="1" />
                <el-option label="较差" value="2" />
                <el-option label="一般" value="3" />
                <el-option label="良好" value="4" />
                <el-option label="优秀" value="5" />
              </el-select>
            </div>
            <div class="indicator-group">
              <div class="form-label">压力水平</div>
              <el-select v-model="diaryForm.stressLevel" placeholder="请选择压力等级">
                <el-option label="很低" value="1" />
                <el-option label="较低" value="2" />
                <el-option label="中等" value="3" />
                <el-option label="较高" value="4" />
                <el-option label="很高" value="5" />
              </el-select>
            </div>
          </div>
          <!-- 操作按钮 -->
          <div class="action-buttons">
            <el-button @click="resetForm">重置</el-button>
            <el-button type="primary" @click="submitForm">提交</el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.emotionDiary-container {
  background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);
  .header-section {
    background: linear-gradient(135deg, #7ed321 0%, #f5a623 100%);
    color: white;
    padding: 48px;
    .header-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  }
  .content {
    margin: 0 auto;
    width: 980px;
    padding: 20px;
    .diary-card {
      margin-bottom: 20px;
      background: white;
      border-radius: 10px;
      padding: 20px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      .title {
        margin-bottom: 20px;
        font-size: 25px;
        font-weight: 600;
        color: #374151;
      }
      .section {
        margin-bottom: 20px;
        p {
          font-size: 15px;
          color: #6b7280;
          margin-bottom: 15px;
        }
      }
      .emotion-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        .emotion-card {
          padding: 15px;
          border: 2px solid #e5e7eb;
          border-radius: 15px;
          text-align: center;
          cursor: pointer;
          background: #f9fafb;
          .emotion-name {
            margin-top: 10px;
            padding: 0 75px;
            color: #374151;
          }
          &.selected {
            border-color: #7ed321;
            background: #f0fdf4;
            transform: translateY(-3px);
          }
        }
      }
      .detail-form {
        .form-label {
          margin: 10px 0;
          color: #374151;
        }
        .life-indicators {
          display: flex;
          gap: 20px;
          .indicator-group {
            flex: 1;
          }
        }
        .action-buttons {
          margin-top: 40px;
        }
      }
    }
  }
}
</style>
