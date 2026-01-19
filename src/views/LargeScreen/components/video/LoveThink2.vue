<script>
export default {
  name: "LoveThink2",
};
</script>

<script setup>
import {
  getUserInfo,
  getHumanInfo,
  getHumanHistory,
  reqSend,
  roundDelete,
  createRound
} from "@/api/loveThinkAI/aiQuesitionAPI.js";
import aisiVideoUrl from "../../../../../public/video/爱思_1.mp4";
import aisiAvatar from "@/assets/images/largeScreen/爱思头像.png";

import {reactive} from "vue";
import {marked} from 'marked'

const chatBoxRef = ref(null);
const message = ref("");
const answer = ref(
  "欢迎使用石渠农牧产业大脑"
);

const emits = defineEmits(["close"])
const closeFn = () => {
  emits("close");
}

let userInfo = {}; // 用户信息
let humanInfo = {}; // 数字人详情
let historyInfo = {};// 历史信息
let firstConversationInfo = {
  firstConversation: true
}; // 首次创建的会话

// 发送信息
let abortController = null;
let isAbort; // 是否终止
const chatStatus = {
  loading: false, // 是否在流式应答中
  thinking: false
}

const chatList = reactive([]);

// 深度思考配置
const msgInput = {
  deepThinking: 1,
  fileUrl: ""
}

const message_backup = ref("");
const isThinking = ref(false); // 控制是否进入思考对答的状态
const sendMessageFn = () => {
  if (chatStatus.loading) return;
  if (!message.value.trim()) return;
  message_backup.value = message.value;
  message.value = '';
  isThinking.value = true;
  isAbort = false;
  streamingResponse();
}

//  对接流式回答的结果
const streamingResponse = async () => {
  chatStatus.loading = true;

  if (!abortController) {
    abortController = new AbortController()
  }

  // historyInfo = await getHumanHistory({
  //   pageNum: 1,
  //   pageSize: 15,
  //   userId: userInfo.id
  // })

  if (firstConversationInfo.firstConversation) {
    firstConversationInfo = await createRound({
      title: message_backup.value
    })
  }

  chatList.push(
    {
      content: {
        type: 'ai',
        data: {
          content: {
            textType: 'markdown',
            text: '',
            title: message_backup.value
          }
        }
      },
      status: 'init'
    }
  )

  const res = await reqSend({
    conversationId: firstConversationInfo.conversationId,
    boId: userInfo.id,
    messages: {
      title: message_backup.value,
    }
  }, abortController, JSON.stringify(msgInput))

  const decoder = new TextDecoder('utf-8')
  const reader = res.body.getReader()
  let buffer = ''

  const processStreamResult = async (result) => {
    const chunk = decoder.decode(result.value, {stream: !result.done})
    buffer += chunk
    const lines = buffer.split('\n')
    buffer = lines.pop()

    lines.forEach(line => {
      if (isAbort) return

      if (line.trim().length > 0) {
        const jsonData = line.substring(line.indexOf('{'))
        const eventData = JSON.parse(jsonData)
        if (!eventData) return

        scrollToBottom()
        if (eventData.event === 'start') {
          chatList[chatList.length - 1].status = 'start'
        } else if (eventData.event !== 'end') {
          chatList[chatList.length - 1].status = 'receiving'
          chatList[chatList.length - 1].content.data.content.text += eventData.content
        }

        if (eventData.event === 'end') {
          chatList[chatList.length - 1].status = 'end'
          onEnd()
        }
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


const onEnd = () => {
  chatStatus.loading = false

  nextTick(() => {
    setTimeout(() => {
      soonScrollToBottom(chatBoxRef.value)
    }, 600)
  })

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

// 控制对话框滚轮到底部
const scrollToBottom = () => {
  smoothScrollToBottom(chatBoxRef.value)
}

onMounted(async () => {
  userInfo = await getUserInfo();

  humanInfo = await getHumanInfo();

  // historyInfo = await getHumanHistory({
  //   pageNum: 1,
  //   pageSize: 15,
  //   userId: userInfo.id
  // })
})

onUnmounted(() => {
  isAbort = true

  if (!firstConversationInfo.firstConversation) {
    roundDelete({
      conversationId: firstConversationInfo.conversationId,
      title: firstConversationInfo.title
    })
  }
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
        <div class="videoBox" :class="[{ chatList: isThinking }]">
            <video ref="videoRef" class="video" loop muted :src="aisiVideoUrl" autoplay disablePictureInPicture
                   controlslist="nodownload nofullscreen noremoteplayback" oncontextmenu="return false"></video>
        </div>
        <div class="inputBox" :class="[{ chatList: isThinking }]">
            <div class="input">
                <el-input
                        class="custom_el-textarea thin-scrollbar"
                        v-model.trim="message"
                        :disabled="chatStatus.loading"
                        @keydown.enter="sendMessageFn"
                        style="width: 100%; height: 100%"
                        show-word-limit autosize type="textarea"
                        placeholder="发送信息给产业大脑..."
                        :maxlength="512"/>
            </div>
            <div class="buttonsBox">
                <div class="emitsBox">
                    <div class="close" @click="closeFn">
                        退出
                    </div>
                </div>
                <div class="uploadButton" :class="[{
          can:!chatStatus.loading
        }]" @click="sendMessageFn" title="发送"></div>
            </div>
        </div>
        <div class="outputBox thin-scrollbar" :class="[{ chatList: isThinking }]">
            <div class="dialogueBox" ref="chatBoxRef">
                <!--                默认的占位-->
                {{ !isThinking ? answer : null }}
                <!--                思考完成时的列表-->
                <div v-for="item in chatList">
                    <div style="text-align: right;padding-right: 4px;">
                        <div class="questionBox">
                            <div class="userQuestion">
                                {{ item.content.data.content.title }}
                            </div>
                        </div>
                    </div>
                    <div class="aisiAvatar" v-if="item.content.type == 'ai'">
                        <img :src="aisiAvatar" alt="">
                        <!--                        爱思-->
                    </div>
                    <div class="answerBox"
                         style="text-indent: 2em"
                         v-if="item.content.type == 'ai'">
                        <div class="answerTitle">深度思考
                            <el-icon class="closeButton" @click="changeThinkDeeplyFoldUp(item)">
                                <ArrowDownBold/>
                            </el-icon>
                        </div>
                        <div class="aiResponse" v-if="item.status==='init' || item.status==='start'">...</div>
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
    border-radius: 20px;

    /* 第一种效果 */
    background-color: #2B2D32;
    background: linear-gradient(135deg, rgba(101, 134, 249, 0.15), rgba(101, 134, 249, 0.05));
    border: 1px solid rgba(101, 134, 249, 0.35);
    box-shadow: 0 0 15px rgba(101, 134, 249, 0.6), inset 0 0 10px rgba(101, 134, 249, 0.2);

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
          height: 0;
        }
      }
    }
  }

}
</style>
