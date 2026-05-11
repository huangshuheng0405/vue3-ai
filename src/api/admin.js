import service from '@/utils/request'

export const login = (data) => {
  // 登录接口
  return service({
    url: '/user/login',
    method: 'post',
    data,
  })
}

/**
 * 获取知识文章分类
 * @returns
 */
export const categoryTree = () => {
  return service({
    url: '/knowledge/category/tree',
    method: 'get',
  })
}

/**
 * 获取知识文章列表
 * @param {*} params 查询参数
 * @returns
 */
export const articlePage = (params) => {
  return service({
    url: '/knowledge/article/page',
    method: 'get',
    params,
  })
}

export const uploadFile = (file, businessInfo) => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('businessType', 'ARTICLE')
  formData.append('businessId', businessInfo.businessId)
  formData.append('businessField', 'cover')

  return service({
    url: '/file/upload',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}

/**
 * 创建知识文章
 * @param {*} data 文章数据
 * @returns
 */
export const createArticle = (data) => {
  return service({
    url: '/knowledge/article',
    method: 'post',
    data,
  })
}

/**
 * 获取知识文章详情
 * @param {*} id 文章ID
 * @returns
 */
export const getArticleDetail = (id) => {
  return service({
    url: `/knowledge/article/${id}`,
    method: 'get',
  })
}

/**
 * 更新知识文章
 * @param {*} id 文章ID
 * @param {*} data 文章数据
 * @returns
 */
export const updateArticle = (id, data) => {
  return service({
    url: `/knowledge/article/${id}`,
    method: 'put',
    data,
  })
}

/**
 * 更新知识文章状态
 * @param {*} id 文章ID
 * @param {*} status 状态
 * @returns
 */
export const updateArticleStatus = (id, data) => {
  return service({
    url: `/knowledge/article/${id}/status`,
    method: 'put',
    data,
  })
}

/**
 * 删除知识文章
 * @param {*} id 文章ID
 * @returns
 */
export const deleteArticle = (id) => {
  return service({
    url: `/knowledge/article/${id}`,
    method: 'delete',
  })
}

/**
 * 获取咨询记录列表
 * @param {*} params 查询参数
 * @returns
 */
export const getConsultationPage = (params) => {
  return service({
    url: '/psychological-chat/sessions',
    method: 'get',
    params,
  })
}

/**
 * 获取咨询记录详情
 * @param {*} sessionId 会话ID
 * @returns
 */
export const getSessionDetail = (sessionId) => {
  return service({
    url: `/psychological-chat/sessions/${sessionId}/messages`,
    method: 'get',
  })
}

/**
 * 获取情感日志列表
 * @param {*} params 查询参数
 * @returns
 */
export const getEmotionalPage = (params) => {
  return service({
    url: '/emotion-diary/admin/page',
    method: 'get',
    params,
  })
}

/**
 * 删除情感日志
 * @param {*} id 情感日志ID
 * @returns
 */
export const deleteEmotionalSession = (id) => {
  return service({
    url: `/emotion-diary/admin/${id}`,
    method: 'delete',
  })
}

/**
 * 获取综合数据分析
 * @returns
 */
export const getAnalysisOverview = () => {
  return service({
    url: '/data-analytics/overview',
    method: 'get',
  })
}

/**
 * 退出登录
 * @returns
 */
export const logout = () => {
  return service({
    url: '/user/logout',
    method: 'post',
  })
}
