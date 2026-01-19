<script>
export default {
  name: "HlsVideoContainer"
}
</script>

<template>
    <div class="hls-video-container">
        <video @dblclick="dblClick"
               ref="videoRef"
               :style="videoStyle"
               muted
               :autoplay="autoplay"
               :loop="loop"
               :poster="poster"
               :controls="controls"
        ></video>

        <!-- 加载状态 -->
        <div v-if="loading" class="video-loading">
            <!--            <div class="loading-spinner"></div>-->
            <!--            <span>视频加载中...</span>-->
            <img :src="loadingGIF" alt="" style="object-fit: contain;">
        </div>

        <!-- 错误状态 -->
        <div v-if="error" class="video-error">
            <!-- <span>{{ error }}</span>
            <button @click="retry" class="retry-btn">重试</button> -->
        </div>
    </div>
</template>

<script setup>
import {ref, onMounted, onUnmounted, watch} from 'vue'
import Hls from 'hls.js'
import loadingGIF from "@/assets/images/视频loding.gif";

// Props
const props = defineProps({
  src: {
    type: String,
    required: true
  },
  autoplay: {
    type: Boolean,
    default: true
  },
  loop: {
    type: Boolean,
    default: false
  },
  poster: {
    type: String,
    default: ''
  },
  videoStyle: {
    type: Object,
    default: () => ({
      objectFit: 'contain',
      height: '100%',
      width: 'auto'
    })
  },
  controls: {
    type: Boolean,
    default: false
  }
})

// Refs
const videoRef = ref(null)
const hls = ref(null)
const loading = ref(false)
const error = ref('')

// 初始化 HLS 播放器
const initHls = () => {
  if (!videoRef.value) return
  loading.value = true
  // 清理之前的实例
  destroyHls()

  const video = videoRef.value

  // 检查浏览器是否原生支持 HLS
  if (video.canPlayType('application/vnd.apple.mpegurl')) {
    // Safari 等原生支持 HLS 的浏览器
    video.src = props.src
    video.addEventListener('loadedmetadata', handleLoaded)
    video.addEventListener('error', handleError)
    return
  }

  // 使用 hls.js
  if (Hls.isSupported()) {
    loading.value = true
    error.value = ''

    hls.value = new Hls({
      debug: false,
      enableWorker: true,
      lowLatencyMode: true,
      backBufferLength: 90,
      maxBufferLength: 30,
      maxMaxBufferLength: 600,
      maxBufferSize: 60 * 1000 * 1000, // 60MB
      maxBufferHole: 0.5,
      maxFragLookUpTolerance: 0.2,
      liveSyncDurationCount: 3,
      liveMaxLatencyDurationCount: 10,
      enableSoftwareAES: true,
      manifestLoadingTimeOut: 10000,
      manifestLoadingMaxRetry: 3,
      manifestLoadingRetryDelay: 500,
      levelLoadingTimeOut: 10000,
      levelLoadingMaxRetry: 3,
      levelLoadingRetryDelay: 500,
      fragLoadingTimeOut: 20000,
      fragLoadingMaxRetry: 6,
      fragLoadingRetryDelay: 500
    })

    hls.value.loadSource(props.src)
    hls.value.attachMedia(video)

    // 事件监听
    hls.value.on(Hls.Events.MANIFEST_PARSED, handleManifestParsed)
    hls.value.on(Hls.Events.ERROR, handleHlsError)

  } else {
    error.value = '您的浏览器不支持 HLS 视频播放'
  }
}

// 事件处理
const handleManifestParsed = () => {
  // console.log('HLS 视频加载成功')
  loading.value = false
  attemptAutoPlay()
}

const handleLoaded = () => {
  console.log('原生 HLS 视频加载成功')
  loading.value = false
  attemptAutoPlay()
}

const handleHlsError = (event, data) => {
  console.error('HLS 错误:', data)
  loading.value = false

  if (data.fatal) {
    switch (data.type) {
      case Hls.ErrorTypes.NETWORK_ERROR:
        error.value = '网络错误，尝试重新加载...'
        hls.value.startLoad()
        break
      case Hls.ErrorTypes.MEDIA_ERROR:
        error.value = '媒体错误，尝试恢复...'
        hls.value.recoverMediaError()
        break
      default:
        error.value = '无法恢复的错误，请重试'
        destroyHls()
        break
    }
  }
}

const handleError = (e) => {
  console.error('视频错误:', e)
  error.value = '视频加载失败'
  loading.value = false
}

// 尝试自动播放
const attemptAutoPlay = () => {
  if (props.autoplay && videoRef.value) {
    videoRef.value.play().catch(e => {
      console.log('自动播放被阻止:', e)
    })
  }
}

// 重试加载
const retry = () => {
  error.value = ''
  initHls()
}

// 清理 HLS 实例
const destroyHls = () => {
  if (hls.value) {
    hls.value.destroy()
    hls.value = null
  }
}

// 播放
const videoPlayFn = () => {
  if (videoRef?.value?.play) {
    videoRef?.value?.play()
  }
}

// 暂停
const videoPauseFn = () => {
  if (videoRef?.value?.pause) {
    videoRef?.value?.pause()
  }
}

// 监听 src 变化
watch(() => props.src, () => {
  initHls()
})

// 生命周期
onMounted(() => {
  initHls()
})

onUnmounted(() => {
  destroyHls()
})

const emits = defineEmits(['dblClick'])
const dblClick = (e) => {
  const react = e.target.getBoundingClientRect();
  if (loading.value || error.value) return;
  emits("dblClick", react);
}

defineExpose({
  videoPlayFn,
  videoPauseFn
})
</script>

<style lang="less" scoped>
.hls-video-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: transparent;
  text-align: center;
}

video {
  display: inline-block;
  background-color: transparent;
  object-fit: contain;
}

.video-loading {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  color: white;
  background: #2B3643;
  padding-top: 5%;
  padding-bottom: 5%;

  > img {
    height: 100%;
    width: auto;
  }
}

.video-error {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  background: #2B3643;
  background-image: url("@/assets/images/largeScreen/CameraStatistics/videoPlaceholder.png");
  background-position: center center;
  background-repeat: no-repeat;
  background-size: 60px auto;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top: 4px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 10px;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.retry-btn {
  margin-top: 10px;
  padding: 8px 16px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.retry-btn:hover {
  background: #0056b3;
}
</style>
