import axios from "axios";

const code = import.meta.env.VITE_AI_CODE;
const VITE_AI_OPEN_URL = import.meta.env.VITE_AI_OPEN_URL;
const VITE_AI_chatapi_URL = import.meta.env.VITE_AI_chatapi_URL;
const VITE_AI_cas_URL = import.meta.env.VITE_AI_cas_URL;
const VITE_AI_sse_URL = import.meta.env.VITE_AI_sse_URL;

const service = axios.create({
  withCredentials: true,
  headers: {
    systemId: import.meta.env.VITE_APP_SYSTEMID,
    'Cache-Control': 'no-cache',
    'X-Requested-With': 'XMLHttpRequest',
  },
})

service.interceptors.response.use((response) => {
  const {data} = response
  if (data.code === 20003) {
    return {}
  }
  return data.data;
})


// 获取用户信息
export const getUserInfo = () => {
  return service({
    url: VITE_AI_OPEN_URL + "/api/nxin.usercenter.user.get/1.0",
    method: "get"
  })
}

// 数字人详情
export const getHumanInfo = () => {
  return service({
    url: VITE_AI_OPEN_URL + "/api/nxin.chatbot.digital.human.code.get/1.0",
    method: "get",
    params: {
      code: code
    }
  })
}

// 数字人常用技能卡片
export const getHumanCommand2 = () => {
  return service({
    url: VITE_AI_chatapi_URL + "/api/portal/v1/command/homePage/" + code,
    method: "get",
  })
}

// 创建一个轮次
export const createRound = (_data = {}) => {
  return service({
    url: VITE_AI_chatapi_URL + "/api/manage/v1/message/channel/session/create",
    method: "POST",
    data: {
      systemId: "3",
      humanCode: code,
      ..._data
    }
  })
}

// 数字人的历史对话
export const getHumanHistory = (_data = {}) => {
  return service({
    method: "POST",
    url: VITE_AI_chatapi_URL + "/api/manage/v1/message/channel/session/list",
    data: {
      ..._data,
      systemId: "3",
      humanCode: code
    }
  })
}

// 数字人 - 会话 - 会话记录
// conversationId:"C0d5c86a7d5954cad9bb67786de0b660e" // 从上一个接口中获取
// pageNum:1
// pageSize:100
export const getHumanRoundChat = (_data = {}) => {
  return service({
    method: "POST",
    url: VITE_AI_chatapi_URL + "/api/manage/v1/message/channel/session/message/list",
    data: _data
  })
}

// cas续期
export const getRefreshOfCas = () => {
  return service({
    method: "GET",
    url: VITE_AI_cas_URL + "/cas/refreshTgt",
  })
}


// 发送消息 - 流式回复
export const reqSend = (_data, signalController, msgInput) => {
  return fetch(
    VITE_AI_sse_URL + "/api/con/chat/v1/webhooks/rest/webhook",
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ..._data,
        code: code,
        systemId: "3",
        type: "3",
        msgInput: msgInput
      }),
      signal: signalController ? signalController.signal : null,
    },
  )
}

// 删除对话历史
export const roundDelete = (data) => {
  return service({
    data,
    method: "POST",
    url: VITE_AI_chatapi_URL + "/api/manage/v1/message/channel/session/delete",
  })
}
