import request from '@/utils/request'

export const register = (data) => {
  return request({
    url: '/user/add',
    method: 'POST',
    data,
  })
}

export const startSession = (data) => {
  return request({
    url: '/psychological-chat/session/start',
    method: 'POST',
    data,
  })
}

export const getSessionList = (params) => {
  return request({
    url: '/psychological-chat/sessions',
    method: 'GET',
    params,
  })
}

/**
 * 删除会话
 * @param {string} sessionId 会话ID
 * @returns {Promise} 删除结果
 */
export const deleteSession = (sessionId) => {
  return request({
    url: `/psychological-chat/sessions/${sessionId}`,
    method: 'DELETE',
  })
}

/**
 * 获取会话详情
 * @param {string} sessionId 会话ID
 * @returns {Promise} 会话详情
 */
export const getSessionDetail = (sessionId) => {
  return request({
    url: `/psychological-chat/sessions/${sessionId}/messages`,
    method: 'GET',
  })
}

/**
 *
 * 获取会话情感分析结果
 * @param {string} sessionId 会话ID
 * @returns {Promise} 会话情感分析结果
 */
export const getSessionEmotion = (sessionId) => {
  return request({
    url: `/psychological-chat/session/${sessionId}/emotion`,
    method: 'GET',
  })
}

/**
 * 添加情感日记
 * @param {*} data 情感日记数据
 * @returns {Promise} 添加结果
 */
export const addEmotionDiary = (data) => {
  return request({
    url: '/emotion-diary',
    method: 'POST',
    data,
  })
}

/**
 * 获取知识文章列表
 * @param {*} params 查询参数
 * @returns {Promise} 知识文章列表
 */
export const getKnowledgeList = (params) => {
  return request({
    url: '/knowledge/article/page',
    method: 'GET',
    params,
  })
}

/**
 * 获取知识文章详情
 * @param {*} id 知识文章ID
 * @returns {Promise} 知识文章详情
 */
export const getKnowledgeDetail = (id) => {
  return request({
    url: `/knowledge/article/${id}`,
    method: 'GET',
  })
}
