<script>
export default {
  name: "SecondaryPage"
}
</script>

<script setup>
import {largeScreenStore} from "@/store/largeScreen.js";
import {getFontSize} from "@/utils/em.js";

const useLargeScreenStore = largeScreenStore();
let secondaryPageNavigation_height = 0;
onMounted(() => {
  useLargeScreenStore.changeShowSecondaryPage(false);
  secondaryPageNavigation_height = secondaryPageNavigation_ref?.value?.offsetHeight;
})
onUnmounted(() => {
  let timer = setTimeout(() => {
    clearTimeout(timer);
    useLargeScreenStore.changeShowSecondaryPage(true);
  }, 350)
})

const props = defineProps({
  secondaryPagesList: {
    type: Array,
    default: () => ([])
  },
  secondaryNavigationActiveIndex: {
    type: Number,
    required: true
  }
})

const emits = defineEmits(["back", "secondaryNavigationClick"])

const backFn = () => {
  emits("back");
  const mapContainer1 = document.getElementById('map-container1');
  mapContainer1.style.display = 'block';
}

const foldUp = ref(true);

const refreshComponentKey = ref(0);
let timer;
const foldUpFn = () => {
  foldUp.value = !foldUp.value;
  // nextTick(() => {
  //   clearTimeout(timer)
  //   timer = setTimeout(() => {
  //     refreshComponentKey.value++;
  //     clearTimeout(timer)
  //   }, 410)
  // })
}

const foldUpFn_2 = (isFoldUp)=>{
    foldUp.value = isFoldUp;
}

// 计算每个按钮的位置 - 圆形右半边
const getButtonStyle = (index) => {
  const totalItems = props.secondaryPagesList.length === 1 ? 0 : props.secondaryPagesList.length;

  // 弧形边参数（右半边）
  const arcWidth = getFontSize(50)     // 弧形边宽度
  // const arcHeight = getFontSize(725)   // 弧形边高度
  const arcHeight = secondaryPageNavigation_height || secondaryPageNavigation_ref?.value?.offsetHeight;// 弧形边高度
  secondaryPageNavigation_height = secondaryPageNavigation_ref?.value?.offsetHeight;
  // console.log(arcHeight)
  if (!arcHeight) return;
  // 计算圆的半径（基于弦高公式）
  const radius = (arcHeight / 2) + (arcWidth * arcWidth) / (8 * arcHeight)

  // console.log(`计算半径: ${radius.toFixed(1)}px`)

  // 圆心位置（相对于弧形边容器）
  // 对于右半边，圆心在容器的左侧
  const centerX = -(radius - arcWidth)  // 圆心在容器左侧外部
  const centerY = arcHeight / 2          // 圆心在垂直居中

  // 角度范围：右半边，从顶部到底部
  // const startAngle = -60   // 右上部分开始角度
  // const endAngle = 60      // 右下部分结束角度

  const startAngle = totalItems * -10  // 右上部分开始角度
  const endAngle = totalItems * 10      // 右下部分结束角度

  // 计算每个按钮的角度
  const angle = startAngle + (index / ((totalItems - 1) || 1)) * (endAngle - startAngle)
  const radian = (angle * Math.PI) / 260

  // 计算位置（相对于弧形边容器）
  const x = centerX + radius * Math.cos(radian)
  const y = centerY + radius * Math.sin(radian)

  // console.log(`按钮 ${index}: 角度=${angle.toFixed(1)}°, x=${x.toFixed(1)}, y=${y.toFixed(1)}`)

  return {
    left: `${x < 0 ? 0 : x}px`,
    top: `${y}px`,
    // transform: 'translate(-50%, -50%)'
  }
}

const secondaryNavigationClick = (index) => {
  emits("secondaryNavigationClick", index);
}

const secondaryPageNavigation_ref = ref(null);

const changN = ref(0);

onMounted(() => {
  window.addEventListener("resize", restSecondaryPageNavigationFn)
})

onUnmounted(() => {
  window.removeEventListener("resize", restSecondaryPageNavigationFn)
})

// 当页面大小变化则刷新 changN
let timer_changN = null;
const restSecondaryPageNavigationFn = () => {
  secondaryPageNavigation_height = 0;
  if (timer_changN) {
    clearTimeout(timer_changN);
  }
  timer_changN = setTimeout(() => {
    changN.value++;
    clearTimeout(timer_changN);
  }, 350);
}

</script>

<template>
    <div class="secondaryPage">
        <!-- 返回按钮 -->
        <div class="backButton" @click="backFn">返回</div>

        <!-- 二级标题 -->
        <div class="level2Heading">{{ secondaryPagesList[secondaryNavigationActiveIndex].title }}</div>

        <div class="contentBox">
            <div ref="secondaryPageNavigation_ref" class="secondaryPageNavigation"
                 :class="{ foldUp: foldUp }">
                <!-- 侧滑按钮 -->
                <div class="button" :class="{ foldUp: foldUp }" @click="foldUpFn"></div>

                <!-- 导航按钮 -->
                <div
                        class="secondaryNavButton no-select"
                        :class="[{secondaryNavButton_active :secondaryNavigationActiveIndex === index}]"
                        v-for="(button, index) in secondaryPagesList"
                        :key="button.index + changN"
                        :title="button.index"
                        :style="getButtonStyle(index)"
                        @click="secondaryNavigationClick(index)"
                >
                    {{ button.name }}
                </div>
            </div>

            <div class="dataBox" :class="{ foldUp: !foldUp }">
                <component :key="refreshComponentKey"
                           @foldUp="foldUpFn_2"
                           :is="secondaryPagesList[secondaryNavigationActiveIndex].component"></component>
            </div>
        </div>
    </div>
</template>

<style lang="less" scoped>
.secondaryPage {
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  background-color: #020C24;
  z-index: 1;
  padding-top: calc(60px + 106px);
  padding-bottom: 20px;

  > .backButton {
    width: 100px;
    height: 38px;
    background-image: url("@/assets/images/largeScreen/Buttons/backButton.png");
    background-size: 100% auto;
    background-position: center center;
    background-repeat: no-repeat;
    cursor: pointer;
    position: absolute;
    right: 20px;
    top: 67px;

    font-family: Source Han Sans CN, Source Han Sans CN, serif;
    font-weight: 500;
    font-size: 16px;
    color: rgba(255, 255, 255, 0.8);
    line-height: 38px;
    text-align: right;
    padding-right: 28px;
    z-index: 1;
  }

  > .level2Heading {
    width: 820px;
    height: 80px;
    line-height: 78px;
    background-image: url("@/assets/images/largeScreen/Level2Heading.png");
    background-size: 100% 100%;
    background-position: center center;
    background-repeat: no-repeat;
    font-family: Source Han Sans CN, Source Han Sans CN, serif;
    font-weight: bold;
    font-size: 28px;
    color: #FFFFFF;
    letter-spacing: 6px;
    text-align: center;
    font-style: normal;
    position: absolute;
    top: 80px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1;
  }

  > .contentBox {
    overflow: hidden;
    position: relative;
    width: 100%;
    height: 100%;
    padding: 0 20px 0 60px;
    z-index: 0;

    > .secondaryPageNavigation.foldUp {
      transform: translateX(calc(-100% + 36px));
    }

    > .secondaryPageNavigation {
      position: absolute;
      top: 0;
      left: 0;
      width: 240px;
      height: 100%; // 使用实际弧形高度
      background-image: url("@/assets/images/largeScreen/Buttons/secondaryPageNavigation.png");
      background-size: 100% 100%;
      background-position: center center;
      background-repeat: no-repeat;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      overflow: visible; // 重要：让按钮可以显示在容器外部
      z-index: 1;

      > .button {
        width: 26px;
        height: 42px;
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%) rotateY(180deg);
        background-image: url("@/assets/images/largeScreen/Buttons/arrow_2.png");
        background-size: 100% 100%;
        cursor: pointer;
        z-index: 10;
      }

      > .button.foldUp {
        transform: translateY(-50%) rotateY(0deg);
      }

      > .secondaryNavButton {
        width: 140px;
        height: 38px;
        text-align: center;
        line-height: 38px;
        background-image: url("@/assets/images/largeScreen/navNormal.png");
        background-size: 100% 100%;
        background-position: center center;

        font-family: Source Han Sans CN, Source Han Sans CN, serif;
        font-weight: bold;
        font-size: 16px;
        color: #FFFFFF;
        cursor: pointer;
        position: absolute;
        left: 0;
        top: 0;
        transform: translate(0, -50%);
        transition: all 0.3s ease;

        &:hover {
          background-image: url("@/assets/images/largeScreen/navActive.png");
          transform: translate(0, -50%) scale(1.05);
        }
      }

      > .secondaryNavButton.secondaryNavButton_active {
        background-image: url("@/assets/images/largeScreen/navActive.png");
        transform: translate(0, -50%) scale(1.02);
      }
    }

    > .dataBox {
      width: calc(100% - 36px - 20px - 20px);
      height: 100%;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      position: absolute;
      right: 0;
      z-index: 0;
      overflow-x: hidden;
    }

    > .dataBox.foldUp {
      //transform: translateX(240px - 36px);
      width: calc(100% - 240px - 36px);
      //width: 100%;
    }
  }
}
</style>
