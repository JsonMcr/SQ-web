import {TransitionPresets, useTransition} from "@vueuse/core";

// 数字过渡动画

export const useEaseInOutSine = (sourceNumber = 0) => {
  const source = shallowRef(sourceNumber);

  const outputValue = useTransition(source, {
    duration: 800,
    easing: TransitionPresets.easeInOutSine
  })

  return [source, outputValue];
}


// 重新刷新数据
export const useRefreshData = (callFn, delay = 60000) => {
  const timer = shallowRef(0);
  onMounted(() => {
    if (timer.value) {
      clearInterval(timer.value);
    }
    callFn()
    timer.value = setInterval(() => {
      callFn()
    }, delay)
  })
  onUnmounted(() => {
    clearInterval(timer.value);
    timer.value = null;
  })
}
