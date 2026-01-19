import arrow from "@/assets/images/largeScreen/Buttons/arrow_2.png"
import Hls from 'hls.js'

const videoSurveillanceFn = () => {
  return `<div class="box_5 flex-row">
	<div class="section_1 flex-col">
	  <div class="text-wrapper_10 flex-col customHeader">
      <span class="text_24">{device_type}</span>
	  </div>
     <div class="image-text_1 flex-row justify-between">
      <img
      draggable="false"
        class="image_8"
        referrerpolicy="no-referrer"
          src=${arrow}
      />
      <span class="text-group_1">环境采集参数</span>
    </div>
		<div class=" videoSurveillanceTemplate contentBox thin-scrollbar">
		<video id="videoSurveillance_video" controls></video>
	  </div>
	  <div class="image-text_1 flex-row justify-between">
      <img
      draggable="false"
        class="image_8"
        referrerpolicy="no-referrer"
        src=${arrow}
      />
      <span class="text-group_1">基本信息</span>
	  </div>
    <div class="text-wrapper">
      <span class="text_label">主体名称：</span>
      <span class="text_value">{owner_name}</span>
    </div>
    <div class="text-wrapper">
      <span class="text_label">负责人：</span>
      <span class="text_value">{manager_name}</span>
    </div>
    <div class="text-wrapper">
      <span class="text_label">联系电话：</span>
      <span class="text_value">{contact_phone}</span>
    </div>
    <div class="text-wrapper">
      <span class="text_label">单位地址：</span>
      <span class="text_value">{address}</span>
    </div>
	</div>
</div>`
}
export default videoSurveillanceFn;


// 当这个弹框出现则调用视频方法
let count = 0;
export const startVideoFn = (src) => {

  const props = {src}
  setTimeout(() => {
    const hls = {
      value: null
    }

    const error = {
      value: null
    }

    const loading = {
      value: null
    }

    const handleLoaded = () => {
      console.log('原生 HLS 视频加载成功')
      loading.value = false
      attemptAutoPlay()
    }

    const video = document.getElementById('videoSurveillance_video');
    observeRemovalWithIntersection(video, () => {
      // 1. 暂停播放
      video.pause();
      console.log('✅ 视频已暂停');

      // 2. 断开视频源（关键步骤）
      video.srcObject = null;
      video.src = '';
      video.load(); // 触发空加载
      console.log('✅ 视频源已断开');

      // 3. 停止所有媒体轨道（MediaStream）
      if (video.srcObject) {
        const stream = video.srcObject;
        if (stream.getTracks) {
          stream.getTracks().forEach(track => {
            track.stop(); // 停止每个轨道
            console.log(`✅ 轨道已停止: ${track.kind} (${track.label || '未命名'})`);
          });
        }
        video.srcObject = null;
      }

      // 4. 移除所有事件监听器（防止内存泄漏）
      video.removeAttribute('onplay');
      video.removeAttribute('onpause');
      video.removeAttribute('onended');

      // 5. 清除引用（帮助垃圾回收）
      video.innerHTML = '';

      // 6. 可选：从DOM中移除
      if (video.parentNode) {
        video.parentNode.removeChild(video);
        console.log('✅ 视频元素已从DOM移除');
      }

      if (hls.value) {
        hls.value.destroy()
        hls.value = null
      }
    })

    const attemptAutoPlay = () => {
      if (video) {
        video.play().catch(e => {
          console.log('自动播放被阻止:', e)
        })
      }
    }

    // 检查浏览器是否原生支持 HLS
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Safari 等原生支持 HLS 的浏览器
      video.src = props.src
      video.addEventListener('loadedmetadata', handleLoaded)
      video.addEventListener('error', startVideoFn)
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

    } else {
      error.value = '您的浏览器不支持 HLS 视频播放'
    }

  }, 600)
}

function observeRemovalWithIntersection(element, callback) {
  if (!element) return null;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        // 元素不再与视口相交（已从DOM移除）
        if (!entry.isIntersecting && !document.body.contains(element)) {
          callback(element);
          observer.disconnect();
        }
      });
    },
    {
      root: null, // 相对于视口
      threshold: 0.01 // 至少1%可见
    }
  );

  observer.observe(element);
  return () => observer.disconnect();
}
