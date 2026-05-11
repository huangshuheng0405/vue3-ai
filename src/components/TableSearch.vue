<template>
  <el-form ref="ruleFormRef" :model="formData">
    <el-row :gutter="20">
      <template v-for="item in formItemAttrs" :key="item.prop">
        <el-col v-bind="item.col">
          <el-form-item :label="item.label" :prop="item.prop">
            <component :is="item.comp" v-model="formData[item.prop]" :placeholder="item.placeholder" style="width: 100%">
              <template v-if="item.comp === 'el-select'">
                <el-option v-for="option in item.options" :key="option.value" :label="option.label" :value="option.value" />
              </template>
            </component>
          </el-form-item>
        </el-col>
      </template>
      <el-col :span="6">
        <el-button type="primary" @click="handleSearch(formData)">查询</el-button>
        <el-button @click="handleReset(ruleFormRef)">重置</el-button>
      </el-col>
    </el-row>
  </el-form>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'

const props = defineProps({
  formItem: {
    type: Array,
    default: () => [],
  },
})

const formItemAttrs = computed(() => {
  const { formItem } = props
  return formItem.map((item) => ({
    ...item,
    col: item.col ?? { xs: 24, sm: 12, md: 8, lg: 6, xl: 6 },
  }))
})

const formData = reactive({})
const ruleFormRef = ref()

const emit = defineEmits(['search'])

// 查询
const handleSearch = (formData) => {
  emit('search', formData)
}

// 重置
const handleReset = (formEl) => {
  if (!formEl) return
  formEl.resetFields()
  // emit('search', formData)
}
</script>
