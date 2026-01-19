<script>
export default {
  name: "tibetanSheep"
}
</script>
<script setup>
import ItemHeaderVue from "@/views/LargeScreen/components/header/itemHeader.vue";
import LoveThinkButton from "@/views/LargeScreen/components/buttons/loveThinkButton.vue";
import LoveThinkVue from "@/views/LargeScreen/components/video/LoveThink2.vue";
import IndicatorTop2 from "@/views/LargeScreen/components/indicator/IndicatorTop2.vue";
import OverviewOfSheepInTheCounty
  from "@/views/LargeScreen/pages/tibetanSheep/components/OverviewOfSheepInTheCounty.vue";
import CustomEchartsVue from "@/components/echarts/customEcharts.vue";
import IndicatorRight4 from "@/views/LargeScreen/components/indicator/IndicatorRight4.vue";

import {
  tibetanSheepOverviewKyeList,
  tibetanSheepOverviewKeys,
  leftItem2,
  leftItem3,
  leftItem4,
  rightItem1,
  rightItem2,
  rightItem3,
  rightItem4,
  typesOfSheep
} from "@/assets/echartsOption/tibetanSheep.js";
import {
  getSheepOverview,
  getSheepSlaughterAndInventory,
  getAnnualSheepOutputValue,
  getAverageCostAndBenefitOfBreedingHeads,
  getTownshipSheepBreedingHerdsmen,
  getSheepPricesInThePast12Months,
  getTownshipOutputValue,
  getSheepProcessingStructureClassification,
} from "@/api/LargeScreen/index.js";
import {useEaseInOutSine, useRefreshData} from "@/hook/DigitalAnimation/DigitalAnimation.js";
import Button_1 from "@/views/LargeScreen/components/buttons/Button_1.vue";
import IndicatorBottom2 from "@/views/LargeScreen/components/indicator/IndicatorBottom2.vue";
import VideoListBottom from "@/views/LargeScreen/components/video/videoListBottom.vue";

const leftItem2_reactive = reactive(leftItem2);
const leftItem3_reactive = reactive(leftItem3);
const leftItem4_reactive = reactive(leftItem4);
const rightItem1_reactive = reactive(rightItem1);
const rightItem2_reactive = reactive(rightItem2);
const rightItem3_reactive = reactive(rightItem3);
const rightItem4_reactive = reactive(rightItem4);
const outputValueData = reactive({});

const loveThinkVueShow = ref(false);
const loveThinkButtonFn = () => {
  loveThinkVueShow.value = !loveThinkVueShow.value;
}

const sheepActiveIndex = ref(0);
const sheepPricesInThePast12Months = reactive([]);
const sheepActiveClick = (index) => {
  sheepActiveIndex.value = index;
  rightItem1_reactive.series[0].data = sheepPricesInThePast12Months[index];
}
useRefreshData(() => {
  getSheepOverview().then((data) => {
    tibetanSheepOverviewKeys.forEach(key => {
      const [source, outputValue] = useEaseInOutSine(0);
      source.value = data[key];
      outputValueData[key] = outputValue;
    })
  })

  getSheepSlaughterAndInventory().then(({statisticalYear, annual_avg_stock_count, annual_slaughter_count,}) => {
    leftItem2_reactive.xAxis.data = statisticalYear;
    leftItem2_reactive.series[0].data = annual_slaughter_count;
    leftItem2_reactive.series[1].data = annual_avg_stock_count;
    leftItem2_reactive._count = leftItem2_reactive._count ? leftItem2_reactive._count + 1 : 1;
  })

  getAnnualSheepOutputValue().then(({statisticalYear, sheep_output_value}) => {
    leftItem3_reactive.xAxis.data = statisticalYear;
    leftItem3_reactive.series[0].data = sheep_output_value;
    leftItem3_reactive._count = leftItem3_reactive._count ? leftItem3_reactive._count + 1 : 1;
  })

  getAverageCostAndBenefitOfBreedingHeads().then(({
                                                    statisticalYear,
                                                    feed_cost,
                                                    vaccine_cost,
                                                    labor_cost,
                                                    benefit_per_head,
                                                  }) => {
    leftItem4_reactive.xAxis[0].data = statisticalYear;
    leftItem4_reactive.xAxis[1].data = statisticalYear;
    leftItem4_reactive.series[0].data = feed_cost;
    leftItem4_reactive.series[1].data = vaccine_cost;
    leftItem4_reactive.series[2].data = labor_cost;
    leftItem4_reactive.series[3].data = benefit_per_head;
    leftItem4_reactive._count = leftItem4_reactive._count ? leftItem4_reactive._count + 1 : 1;
  })

  getSheepPricesInThePast12Months().then(({
                                            statistical_month,
                                            live_sheep_price,
                                            mutton_price,
                                          }) => {
    sheepPricesInThePast12Months.push(live_sheep_price, mutton_price);
    rightItem1_reactive.xAxis.data = statistical_month;
    rightItem1_reactive.series[0].data = sheepPricesInThePast12Months[sheepActiveIndex.value];
    rightItem1_reactive._count = rightItem1_reactive._count ? rightItem1_reactive._count + 1 : 1;
  })

  getTownshipSheepBreedingHerdsmen().then(({
                                             township_name,
                                             herder_households,
                                           }) => {
    rightItem2_reactive.yAxis.data = township_name;
    rightItem2_reactive.series[0].data = herder_households;
    rightItem2_reactive._count = rightItem2_reactive._count ? rightItem2_reactive._count + 1 : 1;
  })

  getTownshipOutputValue().then(({
                                   township_name,
                                   sheep_output_value,
                                 }) => {
    rightItem3_reactive.yAxis.data = township_name;
    rightItem3_reactive.series[0].data = sheep_output_value;
    rightItem3_reactive._count = rightItem3_reactive._count ? rightItem3_reactive._count + 1 : 1;
  })

  getSheepProcessingStructureClassification().then((list) => {
    rightItem4_reactive.series[0].data = list.sort((a, b) => (b.value - a.value));
    rightItem4_reactive._count = rightItem4_reactive._count ? rightItem4_reactive._count + 1 : 1;
  })
})

const VideoListBottomShow = ref(false)
const VideoList = ref([]);

let closeButton = null;
const setVideoURLFn = (videoURLList) => {
  VideoListBottomShow.value = true;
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
        <IndicatorTop2 :output-value-data="outputValueData" :list="tibetanSheepOverviewKyeList"/>
        <!--        基地分布-->
        <IndicatorRight4 @setVideoURL="setVideoURLFn"/>
        <!--        下布局样式-->
        <IndicatorBottom2/>
        <!--        爱思按钮-->
        <LoveThinkButton @click="loveThinkButtonFn"/>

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
    <div class="leftBox box">
        <div class="itemBox">
            <ItemHeaderVue title="全县绵羊概况"></ItemHeaderVue>
            <div class="content">
                <OverviewOfSheepInTheCounty/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="历年存栏/出栏分析" unit="（万头）"></ItemHeaderVue>
            <div class="content">
                <CustomEchartsVue :key="leftItem2_reactive._count" :the-option="leftItem2_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="历年绵羊产值变化" unit="（万元）"></ItemHeaderVue>
            <div class="content">
                <CustomEchartsVue :key="leftItem3_reactive._count" :the-option="leftItem3_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="养殖头均成本与效益" unit="（元/头）"></ItemHeaderVue>
            <div class="content">
                <CustomEchartsVue :key="leftItem4_reactive._count" :the-option="leftItem4_reactive"/>
            </div>
        </div>
    </div>
    <div class="rightBox box">
        <div class="itemBox">
            <ItemHeaderVue title="绵羊近12个月市场价格走势" unit="（元/公斤）"></ItemHeaderVue>
            <div class="content">
                <div class="rowButtons">
                    <Button_1 v-for="buttonObj in typesOfSheep" @click="()=>{
                        sheepActiveClick(buttonObj.index)
                    }"
                              :class-names="[{active:buttonObj.index === sheepActiveIndex}]">{{ buttonObj.txt }}
                    </Button_1>
                </div>
                <CustomEchartsVue :key="rightItem1_reactive._count" :the-option="rightItem1_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="乡镇绵羊养殖牧民总数Top5" unit="（户）"></ItemHeaderVue>
            <div class="content">
                <CustomEchartsVue :key="rightItem2_reactive._count" :the-option="rightItem2_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="乡镇产值Top5" unit="（万元）"></ItemHeaderVue>
            <div class="content">
                <CustomEchartsVue :key="rightItem3_reactive._count" :the-option="rightItem3_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="绵羊加工结构分析" unit="（吨）"></ItemHeaderVue>
            <div class="content">
                <CustomEchartsVue :key="rightItem4_reactive._count" :the-option="rightItem4_reactive"/>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.leftBox {
  width: 420px;
  padding: 0 0 20px 20px;
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
}

.rightBox {
  width: 420px;
  padding: 0 20px 20px 0;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
}

.box {
  > .itemBox {
    width: 100%;
    height: calc(100% / 4);
    position: relative;

    .customTitle {
      font-family: Source Han Sans CN, Source Han Sans CN, serif;
      font-weight: bold;
      font-size: 17px;
      color: #EBF8FF;
    }

    > .content {
      position: relative;
      width: 100%;
      height: calc(100% - 40px);

      > .rowButtons {
        position: absolute;
        left: 0;
        top: 0;
        right: 0;
        height: 30px;
        display: flex;
        justify-content: center;
        z-index: 1;
      }
    }
  }
}
</style>
