<script>
export default {
  name: "husbandryOverview"
}
</script>

<script setup>
import {keys} from "@/views/LargeScreen/pages/husbandryOverview/config_js/index.js";
import ItemHeaderVue from "@/views/LargeScreen/components/header/itemHeader.vue";
import CustomEchartsVue from "@/components/echarts/customEcharts.vue";
import SmartSupervision from "@/views/LargeScreen/components/customTemplate/SmartSupervision.vue";
import IndicatorTop from "@/views/LargeScreen/components/indicator/IndicatorTop.vue";
import IndicatorBottom from "@/views/LargeScreen/components/indicator/IndicatorBottom.vue";
import IndicatorRight from "@/views/LargeScreen/components/indicator/IndicatorRight.vue";
import LoveThinkButton from "@/views/LargeScreen/components/buttons/loveThinkButton.vue";
import LoveThinkVue from "@/views/LargeScreen/components/video/LoveThink2.vue";
import DetailsOfSubjectDistribution from "@/views/LargeScreen/components/indicator/DetailsOfSubjectDistribution.vue";
import ShiquStyleVideo from "@/views/LargeScreen/components/customTemplate/ShiquStyleVideo.vue";
import VideoListBottom from "@/views/LargeScreen/components/video/videoListBottom.vue";
import {
  analysisOfAnnualOutputValue,
  getAgricultural,
  getAgriculturalIndustry,
  getAgricultureAndAnimal,
  getHerdsmenIncome,
  getTownship,
  getOutputValue
} from "@/api/LargeScreen/index.js";
import {useRefreshData, useEaseInOutSine} from "@/hook/DigitalAnimation/DigitalAnimation.js";

import {
  leftItem1,
  leftItem2,
  leftItem3,
  rightItem1,
  rightItem2,
  rightItem4
} from "@/assets/echartsOption/husbandryOverview.js";

const leftItem1_reactive = reactive(leftItem1);
const leftItem2_reactive = reactive(leftItem2);
const leftItem3_reactive = reactive(leftItem3);
const rightItem1_reactive = reactive(rightItem1);
const rightItem2_reactive = reactive(rightItem2);
const rightItem4_reactive = reactive(rightItem4);

const outputValueData = reactive({});

const loveThinkVueShow = ref(false);
const loveThinkButtonFn = () => {
  loveThinkVueShow.value = !loveThinkVueShow.value;
}

const detailsOfSubjectDistributionShow = ref(false);
const detailsOfSubjectDistributionInfo = ref({});
const clickMarkerFn = (info) => {
  detailsOfSubjectDistributionShow.value = true;
  detailsOfSubjectDistributionInfo.value = info;

  VideoListBottomShow.value = true;
}

const VideoListBottomShow = ref(false)
const VideoList = ref([]);


// 刷新数据
useRefreshData(() => {
  getOutputValue().then(data => {
    const obj = data[0];
    keys.forEach(key => {
      const [source, outputValue] = useEaseInOutSine(0);
      source.value = obj[key];
      outputValueData[key] = outputValue;
    })
  })

  analysisOfAnnualOutputValue().then((data => {
    const {xAxisData, total_output_value, yoy_growth_percent} = data;
    leftItem1_reactive.xAxis.data = xAxisData;
    leftItem1_reactive.series[0].data = total_output_value;
    leftItem1_reactive.series[1].data = yoy_growth_percent;
    leftItem1_reactive._count = leftItem1_reactive._count ? leftItem1_reactive._count + 1 : 1;
  }))

  getAgricultural().then(data => {
    leftItem2_reactive.series[0].data = data
    leftItem2_reactive._count = leftItem2_reactive._count ? leftItem2_reactive._count + 1 : 1;
  })

  getTownship().then((data) => {
    const {xAxisData, yAxisData} = data;
    leftItem3_reactive.yAxis.data = yAxisData;
    leftItem3_reactive.series[0].data = xAxisData;
    leftItem3_reactive._count = leftItem3_reactive._count ? leftItem3_reactive._count + 1 : 1;
  })

  getAgriculturalIndustry().then(data => {
    const {xAxisData, series_0_Data} = data;
    rightItem1_reactive.xAxis.data = xAxisData;
    rightItem1_reactive.series[0].data = series_0_Data;
    rightItem1_reactive._count = rightItem1_reactive._count ? rightItem1_reactive._count + 1 : 1;
  })

  getHerdsmenIncome().then(data => {
    const {xAxisData, series_0_Data} = data;
    rightItem2_reactive.xAxis.data = xAxisData;
    rightItem2_reactive.series[0].data = series_0_Data;
    rightItem2_reactive._count = rightItem2_reactive._count ? rightItem2_reactive._count + 1 : 1;
  })

  getAgricultureAndAnimal().then(({data}) => {
    rightItem4_reactive.series[0].data = data;
    rightItem4_reactive._count = rightItem4_reactive._count ? rightItem4_reactive._count + 1 : 1;

  })
})

let closeButton = null;
const setVideoURLFn = (videoURLList) => {
  VideoListBottomShow.value = Boolean(videoURLList.length);
  VideoList.value = videoURLList;

  nextTick(() => {
    closeButton = document.querySelectorAll(".mars3d-popup-close-button.mars3d-popup-color.closeButton")[0];
    closeButton?.addEventListener('click', closeButtonFn)
  })
}

const closeButtonFn = () => {
  VideoListBottomShow.value = false;
  offCloseButtonFn()
}

// 解除 closeButton 的click事件
const offCloseButtonFn = () => {
  if (closeButton) {
    closeButton?.removeEventListener('click', closeButtonFn);
  }
}

const VideoListBottomCloseFn = () => {
  offCloseButtonFn();
  VideoListBottomShow.value = false
  if (closeButton) {
    closeButton.click();
  }
}

onUnmounted(() => {
  offCloseButtonFn();
})
</script>

<template>
  <!--    中间部分-->
    <div class="middleBox" style="pointer-events: none">
        <!--        面板的布局-->
        <IndicatorTop :output-value-data="outputValueData"/>
        <transition name="fade">
            <IndicatorBottom :output-value-data="outputValueData" v-show="!VideoListBottomShow"/>

        </transition>
        <!--        基地分布-->
        <IndicatorRight @clickMarker="clickMarkerFn" @setVideoURL="setVideoURLFn"/>
        <!--        爱思按钮-->
        <LoveThinkButton @click="loveThinkButtonFn"/>
        <!--            地图打点点击后的详情-->
        <transition name="scale-fade">
            <DetailsOfSubjectDistribution v-if="detailsOfSubjectDistributionShow"
                                          @close="detailsOfSubjectDistributionShow = false"
                                          :info="detailsOfSubjectDistributionInfo"/>
        </transition>

        <transition name="swipe-up">
            <VideoListBottom
                    v-if="VideoListBottomShow"
                    @close="VideoListBottomCloseFn"
                    :list="VideoList"
            />
        </transition>

        <!--        爱思-->
        <transition name="scale-fade">
            <LoveThinkVue v-if="loveThinkVueShow" @close="loveThinkVueShow = false"/>
        </transition>
    </div>
  <!--    左右布局-->
    <div class="leftBox box">
        <div class="itemBox">
            <ItemHeaderVue title="历年农牧总产值分析" unit="（万元）"/>
            <div class="content">
                <CustomEchartsVue :key="leftItem1_reactive._count" :the-option="leftItem1_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="农牧产值结构分析" unit="（万元）"/>
            <div class="content">
                <CustomEchartsVue :key="leftItem2_reactive._count" :the-option="leftItem2_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="乡镇农牧产值Top5" unit="（万元）"/>
            <div class="content">
                <CustomEchartsVue :key="leftItem3_reactive._count" :the-option="leftItem3_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="石渠风采"/>
            <div class="content">
                <ShiquStyleVideo/>
            </div>
        </div>
    </div>
    <div class="rightBox box">
        <div class="itemBox">
            <ItemHeaderVue title="农牧产业经济贡献率" unit="（%）"/>
            <div class="content">
                <CustomEchartsVue :key="rightItem1_reactive._count"
                                  :the-option="rightItem1_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="牧民户均收益分析" unit="（万元）"/>
            <div class="content">
                <CustomEchartsVue :key="rightItem2_reactive._count" :the-option="rightItem2_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="智慧监管"/>
            <div class="content">
                <SmartSupervision/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="农牧产业主体分析" unit="（户）"/>
            <div class="content">
                <CustomEchartsVue :key="rightItem4_reactive._count" :the-option="rightItem4_reactive"/>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.box {
  > .itemBox {
    width: 100%;
    height: calc(100% / 4);

    > .content {
      width: 100%;
      height: calc(100% - 40px);
      //background: #67c23a;
    }
  }
}

.leftBox {
  width: 420px;
  padding: 0 0 20px 20px;
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  //background: linear-gradient(0deg, rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.009));
}

.rightBox {
  width: 420px;
  padding: 0 20px 20px 0;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  //background: linear-gradient(360deg, rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.009));
}

.middleBox {
  position: absolute;
  left: 420px;
  top: 40px;
  bottom: 0;
  right: 420px;

  .scale-fade-enter-active,
  .scale-fade-leave-active {
    transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .scale-fade-enter-from {
    opacity: 0;
    transform: scale(0.5);
  }

  .scale-fade-leave-to {
    opacity: 0;
    transform: scale(0.5);
  }

  .swipe-up-enter-active,
  .swipe-up-leave-active {
    transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .swipe-up-enter-from {
    opacity: 0;
    transform: translateY(80%);
  }

  .swipe-up-leave-to {
    opacity: 0;
    transform: translateY(80%);
  }
}
</style>
