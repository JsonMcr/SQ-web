<script setup>
import * as echarts from "echarts";
import 'echarts-liquidfill'
// import { debounce } from 'lodash-es'; // 或者自己实现防抖

const emits = defineEmits(['chartClick']);

const main = ref();
const props = defineProps({
  theOption: {
    type: Object,
    default: () => {
      return {
        xAxis: {
          type: 'category',
          data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            data: [120, 200, 150, 80, 70, 110, 130],
            type: 'bar'
          }
        ]
      }
    }
  },
  width: {
    type: String,
    default: "100%"
  },
  height: {
    type: String,
    default: "100%"
  },
  notMerge: {
    default: true
  },
  // 新增：防抖延迟时间
  resizeDebounce: {
    type: Number,
    default: 300
  },
  // 新增：是否开启自动响应式
  autoResize: {
    type: Boolean,
    default: true
  }
})

let myChart;
let resizeObserver = null;

// 防抖函数（如果不想引入 lodash，可以自己实现）
const debounceFn = (func, wait) => {
  let timeoutId;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeoutId);
      func(...args);
    };
    clearTimeout(timeoutId);
    timeoutId = setTimeout(later, wait);
  };
};

const init = () => {
  if (!main.value) return;

  // 如果已存在实例，先销毁
  if (myChart) {
    myChart.dispose();
  }

  myChart = echarts.init(main.value, null, {
    renderer: 'svg',
    useDirtyRect: true,
    useCoarsePointer: true,
  });

  myChart.setOption({
    color: ['#376DF7', '#53B997', '#6750AA', '#F8C541', '#FF9B47', '#68B2FF', '#7A4388'],
    ...props.theOption,
  });
}

// 响应式调整大小（带防抖）
const handleResize = debounceFn(() => {
  if (myChart && !myChart.isDisposed()) {
    // console.log('handleResize')
    myChart.resize({
      animation: {
        duration: 300, // 添加过渡动画
        easing: 'quadraticInOut'
      }
    });
  }
}, props.resizeDebounce);

// 监听容器大小变化
const initResizeObserver = () => {
  if (!props.autoResize) return;

  // 使用 ResizeObserver 监听容器大小变化
  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(main.value);
  } else {
    // 降级方案：监听窗口大小变化
    window.addEventListener('resize', handleResize);
  }
}

// 清理监听器
const cleanupResizeObserver = () => {
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  } else {
    window.removeEventListener('resize', handleResize);
  }
}

const chartClick = function (params) {
  emits("chartClick", {params, myChart});
}

const refreshedFn = () => {
  if (myChart && !myChart.isDisposed()) {
    // console.log('refreshedFn')
    myChart.setOption({
      animation: true,
      animationDuration: 1000,        // 初始动画时长
      animationDurationUpdate: 800,   // 更新动画时长 ⭐ 关键
      animationEasing: 'cubicOut',    // 缓动函数
      animationEasingUpdate: 'cubicOut',
      color: ['#376DF7', '#53B997', '#6750AA', '#F8C541', '#FF9B47', '#68B2FF', '#7A4388'],
      ...props.theOption,
    }, {
      notMerge: false,
      lazyUpdate: true,
      silent: false  // 确保触发动画
    });
  }
}

// 显式调整大小方法（供外部调用）
const resizeChart = () => {
  if (myChart && !myChart.isDisposed()) {
    myChart.resize();
  }
}

function animationFinishedHandler() {
  // console.log('动画执行完成');
  initResizeObserver();
  // 执行完成后移除监听器
  myChart.off('finished', animationFinishedHandler);
}

onMounted(() => {
  nextTick(() => {
    init();
    myChart.on('finished', animationFinishedHandler);
    myChart.on("click", chartClick);
  });
});

onUnmounted(() => {
  clearTimeout(timer.value);
  cleanupResizeObserver();
  if (myChart && !myChart.isDisposed()) {
    myChart.off("click", chartClick);
    myChart.dispose();
    myChart = null;
  }
});

let timer = shallowRef(null);
// 监听选项变化
watch(() => props.theOption, () => {
  // console.log('watch')
  if (timer.value) {
    clearTimeout(timer.value);
  }

  timer.value = setTimeout(() => {
    refreshedFn();
    clearTimeout(timer.value);
    timer.value = null;
  }, 300)
}, {
  deep: true,
  flush: 'post'
});

// 监听宽高变化
watch([() => props.width, () => props.height], () => {
  nextTick(() => {
    resizeChart();
  });
});

// 监听自动响应式开关
watch(() => props.autoResize, (newVal) => {
  if (newVal) {
    initResizeObserver();
  } else {
    cleanupResizeObserver();
  }
});

defineExpose({
  refreshedFn,
  resizeChart,
  getInstance: () => myChart
});
</script>

<template>
    <div
            :style="{
      width,
      height,
      position: 'relative'
    }"
            class="theEchartsBox"
            ref="main"
    >
        <!-- 可以在这里添加加载状态等 -->
    </div>
</template>

<style scoped lang="less">
.theEchartsBox {
  width: 100%;
  height: 100%;
  //min-height: 200px; /* 确保有最小高度 */
}
</style>
