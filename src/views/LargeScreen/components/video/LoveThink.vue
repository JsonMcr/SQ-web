<script>
export default {
  name: "LoveThink",
};
</script>

<script setup>
import aisiVideoUrl from "../../../../../public/video/爱思_1.mp4";
import aisiAvatar from "@/assets/images/largeScreen/爱思头像.png";
// import userAvatar from "@/assets/images/largeScreen/用户头像.png";
// import connectInternetIcon from "@/assets/images/largeScreen/loveThinkButton/互联网.png";
// import deepThink from "@/assets/images/largeScreen/loveThinkButton/深度思考.png";
import {
  reqCheckLogin,
  reqUserInfo,
  reqHumanDetail,
  postZfMsg,
  reqGenLoginEncKey,
  reqUserLogin
} from "@/api/loveThinkAI/aiHome.js";
import {reactive} from "vue";
import {marked, Renderer} from 'marked'
// import {CloseBold} from "@element-plus/icons-vue";
// import {Close} from "@element-plus/icons-vue";
// import {getFontSize} from "@/utils/em.js";
import {enc} from "@/plugin/loginEnc.js";

// const videoRef = ref(null);
const chatBoxRef = ref(null);
const message = ref("");
const answer = ref(
  "欢迎使用石渠农牧产业大脑"
);

const emits = defineEmits(["close"])
const closeFn = () => {
  emits("close");
}

const isLogin = ref(true);
const accountInfo = {
  account: '13000008066',
  password: 'a123456a'
}
let userInfo = {}; // 用户信息
let humanInfo = {}; // 人员信息
let chatInfo = {
  messageRound: ""
}
// 自动登录
const autoLogin = async () => {
  const {data = false} = await reqCheckLogin(); // 检查是否已经登陆过

  if (data) {
    isLogin.value = true
  } else {
    //   如果没有登陆过，则重新一账密登录。
    const encryptInfo = await encryptPwd(accountInfo.password)
    const {code} = await reqUserLogin({
      userName: accountInfo.account,
      type: encryptInfo.type,
      password: encryptInfo.password,
      loginTicket: encryptInfo.ticket,
      sliderCode: null,
      service: '',
      systemId: 55,
      tn: '',
    })
    if (code === 0) {
      isLogin.value = true
    }
  }

  if (data) {
    isLogin.value = true;
    const {data = {}} = await reqUserInfo();
    userInfo = data || {};
  }
};
// 获取数字人详情
const getHumanInfo = async () => {
  // const {data = {}} = await reqHumanDetail("dh02025070816440001");
  // const {data = {}} = await reqHumanDetail("dh02025110611210001");
  const {data = {}} = await reqHumanDetail(import.meta.env.VITE_API_chat_code);
  humanInfo = data;
};

// 密码校验
const encryptPwd = async (password) => {
  // enc
  const {d, m, e} = await reqGenLoginEncKey()
  return {type: 1, password: enc(m, e, password), ticket: d}
}

// 发送信息
let abortController = null;
let isAbort; // 是否终止
const loginJid = '1174252478383900'
const chatStatus = {
  loading: false,
  thinking: false
}
let captionList = [];
const chatList = reactive([]);
const streamAnswer = reactive({
  content: {
    type: 'ai',
    data: {
      content: {
        textType: 'markdown',
        text: ''
      }
    }
  },
  status: 'init'
})

const message_backup = ref("");
const sendMessageFn = () => {
  if (!message.value.trim()) return;
  message_backup.value = message.value;
  handleSend(message.value)
}

const handleSend = async (question) => {
  if (chatStatus.loading) return

  const tempText = question;

  captionList = []

  chatList.push({
    timestamp: new Date().getTime(),
    msgType: 5,
    content: {
      title: tempText
    },
    from: loginJid,
    to: humanInfo.accountId
  })
  const params = {
    title: tempText,
    messageRound: chatInfo.messageRound || null,
    questionId: `${userInfo.id}-${+new Date()}-${Math.floor(Math.random() * 900) + 100}`
  }

  if (humanInfo.flowReply) {
    await _sendApi2(params)
    chatStatus.loading = true
  } else {
    await _sendApi(params)
    chatStatus.loading = true
    setTimeout(() => {
      chatStatus.loading = false
    }, 60000)
  }

  chatStatus.thinking = true
  message.value = "";
  scrollToBottom()
}

const _sendApi = async (params) => {
  const {accountId, jid} = humanInfo
  const sendParams = {
    from: loginJid,
    title: params.title,
    to: `${accountId},${jid}`,
    type: 3,
    scene: 2,
    message_round: params.messageRound,
    is_new_round: !params.messageRound,
    group_id: '4034891',
    enterprise_id: '4034890',
    question_id: params.questionId
  }

  const {data} = await postZfMsg(sendParams)
  if (!params.messageRound && typeof data === 'string') {
    const replyInfo = JSON.parse(data)
    chatInfo.messageRound = replyInfo.messageRound || ''
  }
}

const _sendApi2 = async (params) => {
  if (!abortController) {
    abortController = new AbortController()
  }
  isAbort = false

  const sendParam = {
    sender: '',
    messages: {
      title: params.title,
      payload: ''
    },
    boId: userInfo.id,
    code: humanInfo.code,
    type: 3,
    systemId: 55,
    questionId: params.questionId,
    messageRound: params.messageRound
  }

  const res = await fetch(import.meta.env.VITE_API_SEE_URL + '/api/con/bypass/v1/webhooks/rest/webhook', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(sendParam),
    signal: abortController.signal
  })
  // eslint-disable-next-line no-debugger
  const decoder = new TextDecoder('utf-8')
  const reader = res.body.getReader()
  let buffer = ''

  const processStreamResult = async (result) => {
    const chunk = decoder.decode(result.value, {stream: !result.done})
    buffer += chunk
    const lines = buffer.split('\n')
    buffer = lines.pop()

    let contentEnd = "";
    lines.forEach(line => {
      if (isAbort) return

      if (line.trim().length > 0) {
        const jsonData = line.substring(line.indexOf('{'))
        const eventData = JSON.parse(jsonData)
        if (!eventData) return

        scrollToBottom()

        if (eventData.event === 'start') {
          _sendApi(params)
          streamAnswer.status = 'loading'
          streamAnswer.content.data.content.text = ''
          openStreamTimeout()
        } else {
          captionList = []
        }

        if (eventData.content && eventData.event !== 'end') {
          chatStatus.thinking = false
          openStreamTimeout()
          streamAnswer.status = 'receiving'
          streamAnswer.content.data.content.text += eventData.content
          if (eventData.content) {
            contentEnd = eventData.content;
          }
          // videoRef.value.play();
        }

        if (eventData.event === 'end') {
          if (contentEnd) {
            streamAnswer.content.data.content.text = contentEnd;
          }
          closeStreamTimeout()
          onEnd()
        }

        console.log(eventData.content)
      }
    })

    if (!result.done) {
      return reader.read().then(processStreamResult)
    }
  }

  reader.read().then(processStreamResult).catch(err => {
    console.error('Stream error:', err)
  })
}

let streamTimeout = null;
const openStreamTimeout = () => {
  closeStreamTimeout()
  streamTimeout = setTimeout(() => {
    closeStreamTimeout()
    captionList = []
    onEnd()
  }, 60000)
}


const onEnd = () => {
  chatStatus.loading = false
  if (streamAnswer.content) {
    chatList.push(JSON.parse(JSON.stringify({...streamAnswer})))
    streamAnswer.content.data.content.text = ''
    streamAnswer.status = 'init'
    // videoRef.value.pause();
    captionList = []
    nextTick(() => {

      setTimeout(() => {
        soonScrollToBottom(chatBoxRef.value)
      }, 600)

    })
  }
  if (abortController) {
    isAbort = true
    try {
      abortController.abort()
    } catch (e) {
      console.error(e)
    }
    abortController = null
  }
}

const closeStreamTimeout = () => {
  if (streamTimeout) {
    clearTimeout(streamTimeout)
    streamTimeout = null
  }
}
// 控制对话框滚轮到底部
const scrollToBottom = () => {
  smoothScrollToBottom(chatBoxRef.value)
}

const renderMarkdown = (content) => {
  const html = marked ? marked.parse(content) : content
  return html
}

onMounted(async () => {
  // 自动登录
  await autoLogin()
  // 获取数字人详情
  await getHumanInfo()
})

onUnmounted(() => {
  isAbort = true
  closeStreamTimeout()
})

// 平滑滚动函数
function smoothScrollToBottom(
  element,
  duration = 500 // 动画持续时间(毫秒)
) {
  const startPosition = element.scrollTop;
  const targetPosition = element.scrollHeight - element.clientHeight;
  const distance = targetPosition - startPosition;
  let startTime = null;

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);

    // 使用缓动函数使滚动更自然
    const easeProgress = easeOutCubic(progress);

    element.scrollTop = startPosition + (distance * easeProgress);

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  }

  requestAnimationFrame(animation);
}

// 缓动函数 - 三次方缓出
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

// 直接到底
function soonScrollToBottom(scrollContainer) {
  scrollContainer.scrollTop = scrollContainer.scrollHeight;
}

const created = () => {
  const renderer = new Renderer()
  renderer.link = function (href, title, text) {
    if (/\.(gif|jpg|jpeg|tiff|png)$/i.test(href)) {
      return `<img src="${href}" alt="${text}" title="${title || ''}" />`
    }
    if (/\.(mp4)$/i.test(href)) {
      return `<span class="videoDom" href="${href}">${text}</span>`
    }
    return `<a href="${href}" ${title ? `title="${title}"` : ''} target="_blank">${text}</a>`
  }

  marked.use({renderer})
}

// created();

function formatAIResponseWithThinkDeeply(content) {
  // 1. 提取 think_deeply 部分
  const thinkDeeplyRegex = /<think_deeply>([\s\S]*?)<\/think_deeply>/i;
  const thinkMatch = content.match(thinkDeeplyRegex);

  let thinkDeeplyContent = '';
  let aiResponse = content;

  if (thinkMatch) {
    // 提取思考内容
    thinkDeeplyContent = thinkMatch[1].trim();
    // 移除原始内容中的 think_deeply 标签
    aiResponse = content.replace(thinkMatch[0], '').trim();
  }

  // 2. 格式化 think_deeply 内容（用p标签包裹）
  function wrapInParagraphs(text) {
    if (!text) return '';

    // 按换行分割，过滤空行，用p标签包裹
    return text
      .split(/\n+/)  // 匹配一个或多个换行
      .filter(line => line.trim().length > 0)  // 过滤空行
      .map(line => `<p>${line.trim()}</p>`)
      .join('');
  }

  // 3. 构建最终HTML
  let resultHTML = '';

  if (thinkDeeplyContent) {
    resultHTML += `
      <div class="thinkDeeply">
        <div class="thinkBody">
          ${wrapInParagraphs(thinkDeeplyContent)}
        </div>
      </div>
    `;
  }

  // 4. 处理AI响应部分
  if (aiResponse) {
    // 将响应内容也用p标签包裹
    const responseParagraphs = wrapInParagraphs(aiResponse);
    resultHTML += `<div class="ai-response">${responseParagraphs}</div>`;
  }

  return resultHTML;
}

function formatAIResponseWithThinkDeeplyObj(content) {
    // 配置 marked
    marked.setOptions({
        breaks: true,      // 将换行转换为 <br>
        gfm: true,         // 启用 GitHub Flavored Markdown
        headerIds: false   // 不自动生成标题ID
    });

    let thinkDeeplyContent = '';
    let aiResponse = '';

    // 检查是否有 <think_deeply> 标签
    const thinkStartIndex = content.indexOf('<think_deeply>');

    if (thinkStartIndex !== -1) {
        // 找到 <think_deeply> 标签

        // 查找 </think_deeply> 结束标签
        const thinkEndIndex = content.indexOf('</think_deeply>');

        if (thinkEndIndex !== -1) {
            // 情况1：有完整闭合标签
            // 提取 think_deeply 内容（从开始标签后到结束标签前）
            thinkDeeplyContent = content.substring(
                thinkStartIndex + '<think_deeply>'.length,
                thinkEndIndex
            ).trim();

            // 提取闭合标签后的内容作为 AI 回复
            aiResponse = content.substring(thinkEndIndex + '</think_deeply>'.length).trim();
        } else {
            // 情况2：没有闭合标签
            // 从 <think_deeply> 标签开始到字符串末尾都是思考内容
            thinkDeeplyContent = content.substring(
                thinkStartIndex + '<think_deeply>'.length
            ).trim();

            // 没有闭合标签，所以没有 AI 回复部分
            aiResponse = '';
        }
    } else {
        // 情况3：没有 think_deeply 标签
        // 整个内容都是 AI 回复
        aiResponse = content.trim();
    }

    // 2. 格式化内容（用p标签包裹）
    function wrapInParagraphs(text) {
        if (!text) return '';

        // 按换行分割，过滤空行
        const lines = text.split(/\n+/).filter(line => line.trim().length > 0);

        if (lines.length === 0) return '';

        // 如果有 Markdown 语法，先用 marked 解析，再用 p 标签包裹
        if (text.includes('**') || text.includes('*') || text.includes('`') ||
            text.includes('#') || text.includes('- ') || text.includes('[')) {

            // 解析 Markdown，然后确保每行在 p 标签内
            let markdownHtml = marked.parse(text);

            // 如果 marked 没有生成 p 标签，我们手动添加
            if (!markdownHtml.includes('<p>') && !markdownHtml.includes('<h')) {
                markdownHtml = lines.map(line => `<p>${marked.parse(line)}</p>`).join('');
            }

            return markdownHtml;
        } else {
            // 纯文本，直接加 p 标签
            return lines.map(line => `<p>${line.trim()}</p>`).join('');
        }
    }

    // 3. 构建最终HTML
    let thinkDeeplyHTML = '';

    if (thinkDeeplyContent) {
        thinkDeeplyHTML = `
      <div class="thinkBody">
        ${wrapInParagraphs(thinkDeeplyContent)}
      </div>
    `;
    }

    const aiResponseHTML = wrapInParagraphs(aiResponse);

    return {
        thinkDeeply: thinkDeeplyHTML,
        aiResponse: aiResponseHTML
    };
}
const changeThinkDeeplyFoldUp = (item) => {
  item.thinkDeeplyFoldUp = !item.thinkDeeplyFoldUp;
}
</script>
<template>
    <div class="loveThinkBox">
        <div class="videoBox" :class="[{ chatList: chatList.length }]">
            <video ref="videoRef" class="video" loop muted :src="aisiVideoUrl" autoplay disablePictureInPicture
                   controlslist="nodownload nofullscreen noremoteplayback" oncontextmenu="return false"></video>
        </div>
        <div class="inputBox" :class="[{ chatList: chatList.length }]">
            <div class="input">
                <el-input
                        class="custom_el-textarea thin-scrollbar"
                        v-model.trim="message"
                        @keydown.enter="sendMessageFn"
                        :disabled="chatStatus.loading"
                        style="width: 100%; height: 100%" show-word-limit autosize type="textarea"
                        placeholder="发送信息给产业大脑..."
                        :maxlength="512"/>
            </div>
            <div class="buttonsBox">
                <div class="emitsBox">
                    <!--                    <div class="think1">-->
                    <!--                        <img :src="connectInternetIcon" alt=""/>-->
                    <!--                        深度思索-->
                    <!--                    </div>-->
                    <!--                    <div class="think2">-->
                    <!--                        <img :src="deepThink" alt=""/>-->
                    <!--                        联网思索-->
                    <!--                    </div>-->
                    <div class="close" @click="closeFn">
                        退出
                    </div>
                </div>
                <div class="uploadButton" :class="[{
          can: (!Boolean(message.trim()) && !chatStatus.loading)
        }]" @click="sendMessageFn" title="发送"></div>
            </div>
        </div>
        <div class="outputBox thin-scrollbar" :class="[{ chatList: chatList.length }]">
            <div class="dialogueBox" ref="chatBoxRef">
                <!--                默认的占位-->
                {{ chatList.length === 0 && streamAnswer.status === 'init' ? answer : null }}
                <!--                正在思考的过程-->
                <div v-if="streamAnswer.status === 'loading' || streamAnswer.status === 'receiving'">
                    <div style="text-align: right;padding-right: 4px" class="questionBox">
                        <!--                        <div class="userAvatar">-->
                        <!--                            登录人 <img :src="userAvatar" alt="">-->
                        <!--                        </div>-->
                        <div class="userQuestion">
                            {{ message_backup }}
                        </div>
                    </div>
                    <div class="aisiAvatar">
                        <img :src="aisiAvatar" alt="">
                        <!--                        爱思-->
                    </div>
                    <div class="answerBox" style="text-indent: 2em">
                        <div class="thinkDeeply"
                             v-html="formatAIResponseWithThinkDeeplyObj(streamAnswer.content.data.content.text).thinkDeeply"></div>
                        <div class="aiResponse"
                             v-html="formatAIResponseWithThinkDeeplyObj(streamAnswer.content.data.content.text || '...').aiResponse"></div>
                    </div>
                </div>
                <!--                思考完成时的列表-->
                <div v-else v-for="item in chatList">
                    <div v-if="item.content.type !== 'ai'" style="text-align: right;padding-right: 4px;">
                        <div class="questionBox">
                            <!--                            <div class="userAvatar">-->
                            <!--                                登录人 <img :src="userAvatar" alt="">-->
                            <!--                            </div>-->
                            <div class="userQuestion">
                                {{ item.content.title }}
                            </div>
                        </div>
                    </div>
                    <div class="aisiAvatar" v-if="item.content.type == 'ai'">
                        <img :src="aisiAvatar" alt="">
                        <!--                        爱思-->
                    </div>
                    <div class="answerBox" style="text-indent: 2em" v-if="item.content.type == 'ai'">
                        <div class="answerTitle">深度思考
                            <el-icon class="closeButton" @click="changeThinkDeeplyFoldUp(item)">
                                <ArrowDownBold/>
                            </el-icon>
                        </div>
                        <div class="thinkDeeply thin-scrollbar" :class="[{thinkDeeplyFoldUp:item.thinkDeeplyFoldUp}]"
                             v-html="formatAIResponseWithThinkDeeplyObj(item.content.data.content.text).thinkDeeply"></div>
                        <div class="aiResponse"
                             v-html="formatAIResponseWithThinkDeeplyObj(item.content.data.content.text).aiResponse"></div>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<style lang="less" scoped>
@keyframes fadeRoundThenShrink {
  0% {
    opacity: 0.5;
    /* 初始完全不透明 */
    border-radius: 80%;
    /* 变成完全圆形 */
    left: 50%;
    bottom: 50%;
    border: 1px solid #2362ED;
  }

  /* 第一步：先变淡+圆角 */
  50% {
    opacity: 0.3;
    /* 变淡到30%透明度 */
    border-radius: 50%;
    /* 变成完全圆形 */
    left: 50%;
    bottom: 50%;
    height: 500px;
    width: 500px;
    border: 1px solid #2362ED;
  }

  /* 第二步：然后缩小 */
  100% {
    opacity: 1;
    /* 更淡一些 */
    border-radius: 50%;
    /* 保持圆形 */
    left: calc(460px + 75px);
    bottom: calc(20px + 75px);
    //top: 90%;
    height: 150px;
    width: 150px;
    border: 1px solid #2362ED;
  }
}

.loveThinkBox {
  width: 100vw;
  height: 100vh;
  background-color: #01041A;
  position: fixed;
  left: 0;
  top: 0;

  > .videoBox.chatList {
    overflow: hidden;
    display: flex;
    justify-content: center;
    //animation: fadeRoundThenShrink 1.2s ease-in-out forwards;
    //transition: all 0.3;
    opacity: 0;
  }

  > .videoBox {
    height: 100%;
    width: auto;
    position: absolute;
    left: 55%;
    bottom: 50%;
    transform: translateY(50%) translateX(-50%);

    > .video {
      height: 100%;
      width: auto;
    }
  }

  > .inputBox.chatList {
    width: 1000px;
    //left: calc(50% + 100px);
  }

  > .inputBox {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: 20px;
    padding: 10px 20px 10px 20px;
    width: 800px;
    height: 150px;
    background: transparent;
    border-radius: 20px;
    //border: 1px solid #0a64ea;
    //box-shadow: inset -1px 0 8px 0 #0a64ea, inset 1px 0 2px 2px #6912f8,
    //inset 0 1px 8px 0 #19d9ff;
    // background-color: #2B2D32;

    /* 第一种效果 */
    background-color: #2B2D32;
    background: linear-gradient(135deg, rgba(101, 134, 249, 0.15), rgba(101, 134, 249, 0.05));
    border: 1px solid rgba(101, 134, 249, 0.35);
    box-shadow: 0 0 15px rgba(101, 134, 249, 0.6), inset 0 0 10px rgba(101, 134, 249, 0.2);
    // box-shadow: 0 2px 8px rgba(101, 134, 249, 0.2);

    > .input {
      width: 100%;
      height: calc(100% - 38px);
      padding-bottom: 10px;

      :deep(.custom_el-textarea) {
        --el-input-border-color: transparent;
        --el-input-hover-border-color: transparent;
        --el-disabled-border-color: transparent;

        .el-textarea__inner {
          font-size: 16px;
          color: whitesmoke;
          width: 100%;
          height: 100% !important;
          background: transparent;
          border-radius: 10px;
          //color: transparent;
        }

        .el-textarea__inner:focus {
          box-shadow: none;
        }

        .el-input__count {
          color: whitesmoke;
          background: transparent;
          font-size: 14px;
        }
      }
    }

    > .buttonsBox {
      height: 38px;
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;

      > .emitsBox {
        display: flex;

        > div {
          width: 120px;
          height: 32px;
          background: transparent;
          border-radius: 16px;
          border: 1px solid #515B72;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 10px 0 10px;

          > img {
            width: 16px;
            height: auto;
            margin-right: 8px;
          }

          font-family: Source Han Sans CN,
          serif;
          font-weight: bold;
          font-size: 14px;
          color: #929db5;
          cursor: pointer;
        }

        > div:not(:last-child) {
          margin-right: 10px;
        }
      }

      > .can.uploadButton {
        background-image: url("@/assets/images/largeScreen/loveThinkButton/发送_2.svg");
      }

      > .uploadButton {
        //background-image: url("@/assets/images/largeScreen/loveThinkButton/上传.png");
        background-image: url("@/assets/images/largeScreen/loveThinkButton/发送_1.svg");
        background-size: 100% 100%;
        background-repeat: no-repeat;
        background-position: center center;
        width: 38px;
        height: 38px;
        cursor: pointer;
      }
    }
  }

  > .outputBox.chatList {
    left: 50%;
    transform: translateX(-50%);
    bottom: 220px;
    padding: 20px;
    width: 1000px;
    height: auto;
    top: 21%;
    background: linear-gradient(180deg, #001C5C 0%, #000000 100%);
    border-radius: 10px 10px 10px 10px;
    border: 1px solid rgba(101, 134, 249, 1);
    //border-image: linear-gradient(91deg, rgba(108, 188, 255, 1), rgba(101, 134, 249, 1), rgba(39, 104, 249, 1)) 1 1;
  }

  > .outputBox {
    width: 260px;
    //height: 0px;

    background: rgba(0, 0, 0, 0.5);
    box-shadow: inset -1px 0 16px 0 #0a64ea, inset 1px 0 16px 0 #6912f8,
    inset 0 2px 8px 0 #19d9ff;
    position: absolute;
    left: 650px;
    top: 42%;
    transform: translateX(-50%);
    border-radius: 20px;
    padding: 20px 10px 20px 10px;

    font-family: Source Han Sans CN, serif;
    font-weight: 400;
    font-size: 16px;
    color: #ffffff;
    transition: all 0.6s;

    > .dialogueBox {
      width: 100%;
      height: 100%;
      overflow-y: auto;
      border-radius: 20px;
      text-indent: 1em;
      padding-bottom: 6px;
      padding-top: 10px;

      .questionBox {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        //margin-top: 10px;


        > .userAvatar {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          font-family: Source Han Sans CN, Source Han Sans CN;
          font-weight: 400;
          font-size: 14px;
          color: #FFFFFF;
          opacity: 0;

          > img {
            width: 32px;
            height: 32px;
            margin-left: 6px;
          }
        }

        > .userQuestion {
          padding: 4px 14px 4px 14px;
          //margin-right: 40px;
          background: #515867;
          border-radius: 20px 20px 0px 20px;
          max-width: 300px;
          user-select: text !important;
          -webkit-user-select: text !important;
          -moz-user-select: text !important;
          -ms-user-select: text !important;
        }
      }

      .aisiAvatar {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        font-family: Source Han Sans CN, Source Han Sans CN;
        font-weight: 400;
        font-size: 14px;
        color: #FFFFFF;
        //margin-bottom: 10px;

        > img {
          width: 32px;
          height: 32px;
          margin-right: 6px;
        }
      }

      :deep(.answerBox) {
        border-radius: 4px;
        //background: linear-gradient(134deg, rgba(26, 102, 255, .25), rgba(128, 64, 255, .25));
        //background: linear-gradient(90deg, #3B1A98, #093CB2);
        padding: 0 10px 10px 10px;
        line-height: 26px;
        font-size: 16px;
        font-weight: 300;
        //background: rgba(77, 77, 83, 0.5);
        border: 1px solid transparent;
        margin-bottom: 20px;

        user-select: text !important;
        -webkit-user-select: text !important;
        -moz-user-select: text !important;
        -ms-user-select: text !important;

        p {
          margin-top: 0;
          margin-bottom: 6px;
        }

        .answerTitle {
          color: rgba(255, 255, 255, 0.8);
          display: flex;
          align-items: center;
          user-select: none;

          > .closeButton {
            margin-left: 10px;
            cursor: pointer;
          }
        }

        .thinkDeeply {
          color: rgba(255, 255, 255, 0.6);
          padding-left: 40px;
          //max-height: 150px;
          transition: height 300ms linear;
          overflow-y: hidden;
          margin-bottom: 10px;
          font-size: 14px;

          > .thinkBody {
            border-left: 1px solid rgba(255, 255, 255, 0.4);
            padding-left: 10px;
          }
        }

        :deep(.thinkDeeply) {
          color: rgba(255, 255, 255, 0.8);
          padding-left: 40px;

          > .thinkBody {
            border-left: 1px solid rgba(255, 255, 255, 0.4);
            padding-left: 10px;
          }
        }

        .thinkDeeply.thinkDeeplyFoldUp {
          height: 0px;
        }
      }
    }
  }

}
</style>
