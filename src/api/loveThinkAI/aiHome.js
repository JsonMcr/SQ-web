import axios from 'axios'
import qs from 'qs';

const chatapi_url = import.meta.env.VITE_API_chatapi_URL;
const cas_url = import.meta.env.VITE_API_cas_URL;
const open_url = import.meta.env.VITE_API_open_URL;
const zntchat_url = import.meta.env.VITE_API_zntchat_URL;

const host = chatapi_url;

const request = axios.create({
  withCredentials: true,
})

// 登录校验
export const reqCheckLogin = async () => {
  const {data} = await request.post(`${cas_url}/cas/isLogin`)
  return data
}

// 获取公钥
export const reqGenLoginEncKey = async (params) => {
  const {data} = await request.post(`${cas_url}/cas/genLoginEncKey`, params);
  return data
}

// 用户登录
export const reqUserLogin = async (params) => {
  const {data} = await request.post(`${cas_url}/cas/userLogin`, qs.stringify(params));
  return data
}

// 登录人信息
export const reqUserInfo = async () => {
  const {data} = await request.get(`${open_url}/api/nxin.usercenter.user.get/1.0`)
  return data
}

// 数字人详情
export const reqHumanDetail = async (code) => {
  const {data} = await request.get(`${open_url}/api/nxin.chatbot.digital.human.code.get/1.0`, {params: {code}})
  return data
}

// 发送json类型消息
export const postZfMsg = async (params) => {
  if (params.title) {
    params.title = params.title.trim()
  }
  const {data} = await request.post(`${open_url}/api/nxin.zntchat.jsonmsg.send/1.0`, qs.stringify(params))
  return data
}

// 历史记录
export const reqFindMessageRoundHistory = async (params) => {
  const {data} = await request.get(`${zntchat_url}/digitalPeople/findMessageRoundHistory`, {params})
  return data
}

// 轮次
export const reqRoundList = async (params) => {
  // https://open.nxin.com/api/nxin.information.nxin.znt.find.message.round.list/1.0 走网关的接口
  const {data} = await request.get(`${zntchat_url}/digitalPeople/findMessageRoundList`, {params})
  return data
}

// 查询数字人知识库列表
export const getHumanKnowledgeInfo = async (humanId) => {
  const {data} = await request.get(`${host}/api/manage/v1/digital/knowledge/human/info?humanId=${humanId}`)
  return data
}

// 删除数字人知识库缓存 (元数据和绑定接口 )
export const deleteHumanKnowledgeCacheInfo = async (humanId) => {
  const {data} = await request.get(`${host}/api/manage/v1/digital/knowledge/human/cache/del?humanId=${humanId}`)
  return data
}


// 删除数字人绑定的知识库
export const deleteHumanKnowledge = async (humanId, params) => {
  const {data} = await request.delete(`${host}/api/manage/v1/digital/knowledge/human/${humanId}/del`, qs.stringify(params))
  return data
}

// 给数字人添加知识库
export const addKnowledge = async (humanId, params) => {
  const {data} = await request.post(`${host}/api/manage/v1/digital/knowledge/human/${humanId}/add`, qs.stringify(params))
  return data
}
// 分页查询知识库列表
export const reqGetBaseBasicInfoPageList = async (params) => {
  // const { data } = await request.post(`${host}/api/manage/v1/digital/knowledge/base/pageList`,
  //   qs.stringify(params))
  // return data
  const {data} = await request.post(`${host}/api/manage/v1/digital/knowledge/base/pageList`, params)
  return data
}

// 分页查询规则库
export const reqGetRuleBasicInfoPageList = async (params) => {
  const {data} = await request.post(`${host}/api/fdrn/queryList`, params)
  return data
}

// 根据ID查询详情
export const reqGetBaseBasicInfoById = async (id) => {
  const {data} = await request.get(`${host}/api/fdrn/queryDetail?id=${id}`)
  return data
}

// 查询执行结果
export const reqGetExecuteResult = async (id) => {
  const {data} = await request.get(`${host}/api/fdrn/queryExecuteResult?id=${id}`)
  return data
}

// 执行脚本
export const reqExecuteScript = async (params) => {
  const {data} = await request.post(`${host}/api/fdrn/execute`, params)
  return data
}

// 新增base
export const reqInsertBase = async (params) => {
  const {data: res} = await request.post(`${host}/api/manage/v1/digital/knowledge/base/add`, params)
  return res
}


// 更新base
export const reqUpdateBase = async (params) => {
  const {data: res} = await request.put(`${host}/api/manage/v1/digital/knowledge/base/edit`, params)
  return res
}
// 删除base
export const reqDeleteBase = async (params) => {
  const {data: res} = await request.delete(`${host}/api/manage/v1/digital/knowledge/base/del`, {
    data: params
  })
  return res
}

// 上传知识
export const reqImportKnowledge = async (data) => {
  const {data: res} = await request.post(`${host}/api/manage/v1/digital/knowledge/base/import`, data)
  return res
}
