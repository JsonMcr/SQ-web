<script>
export default {
  name: "yakIndustry"
}
</script>


<script setup>
import ItemHeaderVue from "@/views/LargeScreen/components/header/itemHeader.vue";
import ItemHeaderHasIcon from "@/views/LargeScreen/components/header/itemHeaderHasIcon.vue";
import CustomEchartsVue from "@/components/echarts/customEcharts.vue";

import SecondaryPageLayout from "@/views/LargeScreen/pages/grassIndustry/components/SecondaryPageLayout.vue";
import secondaryPagesList from "@/views/LargeScreen/pages/yakIndustry/SecondaryPages/secondaryPages.js";
import {useEaseInOutSine, useRefreshData} from "@/hook/DigitalAnimation/DigitalAnimation.js";

import {
  getCattleIndustryOverview,
  getyakOutputValue,
  getYakExistinAndOut,
  getYakBreeding,
  getYakCostToBenefit,
  getYak12MonthMarketTrend,
  getTotalNumberOfHerdsmen, getYakMilkProduction, getYakProcessingStructure,
} from "@/api/LargeScreen/index.js";
import {
  leftItem1,
  leftItem2,
  leftItem3,
  leftItem4,
  rightItem1,
  rightItem2,
  rightItem3,
  rightItem4,
  cowListButton,
  cattleConsumptionOverviewKyeList,
  cattleConsumptionOverviewKeys,
} from "@/assets/echartsOption/yakIndustry.js";
import LoveThinkButton from "@/views/LargeScreen/components/buttons/loveThinkButton.vue";
import LoveThinkVue from "@/views/LargeScreen/components/video/LoveThink2.vue";
import Button_1 from "@/views/LargeScreen/components/buttons/Button_1.vue";
import IndicatorTop2 from "@/views/LargeScreen/components/indicator/IndicatorTop2.vue";
import IndicatorRight3 from "@/views/LargeScreen/components/indicator/IndicatorRight3.vue";
import IndicatorBottom2 from "@/views/LargeScreen/components/indicator/IndicatorBottom2.vue";
import VideoListBottom from "@/views/LargeScreen/components/video/videoListBottom.vue";

const leftItem1_reactive = reactive(leftItem1);
const leftItem2_reactive = reactive(leftItem2);
const leftItem3_reactive = reactive(leftItem3);
const leftItem4_reactive = reactive(leftItem4);
const rightItem1_reactive = reactive(rightItem1);
const rightItem2_reactive = reactive(rightItem2);
const rightItem3_reactive = reactive(rightItem3);
const rightItem4_reactive = reactive(rightItem4);

const loveThinkVueShow = ref(false);
const loveThinkButtonFn = () => {
  loveThinkVueShow.value = !loveThinkVueShow.value;
}


const cowActiveIndex = ref(0);
const yak12MonthMarketTrendList = ref([]);
const cowActiveClick = (index) => {
  cowActiveIndex.value = index;
  rightItem1_reactive.series[0].data = yak12MonthMarketTrendList.value[index]

}

const outputValueData = reactive({});

useRefreshData(() => {
  getCattleIndustryOverview().then(data => {
    cattleConsumptionOverviewKeys.forEach(key => {
      const [source, outputValue] = useEaseInOutSine(0);
      source.value = data[key];
      outputValueData[key] = outputValue;
    })
  })

  getyakOutputValue().then(({overTheYears, dataList}) => {
    leftItem1_reactive.xAxis.data = overTheYears;
    leftItem1_reactive.series[0].data = dataList;
    leftItem1_reactive._count = leftItem1_reactive._count ? leftItem1_reactive._count + 1 : 1;
  })

  getYakExistinAndOut().then(({overTheYears, yak_annual_slaughter, yak_avg_stock}) => {
    leftItem2_reactive.xAxis.data = overTheYears;
    leftItem2_reactive.series[0].data = yak_annual_slaughter;
    leftItem2_reactive.series[1].data = yak_avg_stock;
    leftItem2_reactive._count = leftItem2_reactive._count ? leftItem2_reactive._count + 1 : 1;
  })

  getYakBreeding().then(({overTheYears, improved_breed_coverage_percent, calving_rate_percent}) => {
    leftItem3_reactive.xAxis.data = overTheYears;
    leftItem3_reactive.series[0].data = calving_rate_percent;
    leftItem3_reactive.series[1].data = improved_breed_coverage_percent;
    leftItem3_reactive._count = leftItem3_reactive._count ? leftItem3_reactive._count + 1 : 1;
  })

  getYakCostToBenefit().then(({overTheYears, feed_cost, labor_cost, vaccine_cost, slaughter_benefit}) => {
    leftItem4_reactive.xAxis[0].data = overTheYears;
    leftItem4_reactive.xAxis[1].data = overTheYears;
    leftItem4_reactive.series[0].data = feed_cost;
    leftItem4_reactive.series[1].data = vaccine_cost;
    leftItem4_reactive.series[2].data = labor_cost;
    leftItem4_reactive.series[3].data = slaughter_benefit;
    leftItem4_reactive._count = leftItem4_reactive._count ? leftItem4_reactive._count + 1 : 1;
  })

  getYak12MonthMarketTrend().then(({statistical_month, list}) => {
    rightItem1_reactive.xAxis.data = statistical_month;
    yak12MonthMarketTrendList.value = list;
    rightItem1_reactive.series[0].data = yak12MonthMarketTrendList.value[cowActiveIndex.value]
    rightItem1_reactive._count = rightItem1_reactive._count ? rightItem1_reactive._count + 1 : 1;
  })

  getTotalNumberOfHerdsmen().then(({township_name, herdsman_count}) => {
    rightItem2_reactive.yAxis.data = township_name;
    rightItem2_reactive.series[0].data = herdsman_count;
    rightItem2_reactive._count = rightItem2_reactive._count ? rightItem2_reactive._count + 1 : 1;
  })

  getYakMilkProduction().then(({statisticalYear, yak_milk_yield_ton}) => {
    rightItem3_reactive.xAxis.data = statisticalYear;
    rightItem3_reactive.series[0].data = yak_milk_yield_ton;
    rightItem3_reactive._count = rightItem3_reactive._count ? rightItem3_reactive._count + 1 : 1;
  })

  getYakProcessingStructure().then((data) => {
    rightItem4_reactive.series[0].data = data;
    rightItem4_reactive._count = rightItem4_reactive._count ? rightItem4_reactive._count + 1 : 1;
  })
})

// 二级页面相关程序
const secondaryPageLayoutShow = ref(false);

const clickRightIcon = (index) => {
  if (index < 0) return
  secondaryNavigationActive_index.value = index;
  secondaryPageLayoutShow.value = true;
}


// 二级页面的导航点击在这里处理
const secondaryNavigationActive_index = ref(0);
const secondaryNavigation_click = (index) => {
  secondaryNavigationActive_index.value = index;
}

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
        <IndicatorTop2 :output-value-data="outputValueData" :list="cattleConsumptionOverviewKyeList"/>
        <!--        基地分布-->
        <IndicatorRight3 @setVideoURL="setVideoURLFn"/>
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
            <ItemHeaderVue title="历年产值变化" unit="（万元）"></ItemHeaderVue>
            <div class="content">
                <CustomEchartsVue :key="leftItem1_reactive._count" :the-option="leftItem1_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="历年均存栏/出栏" unit="（万头）"
            ></ItemHeaderVue>
            <div class="content">
                <CustomEchartsVue :key="leftItem2_reactive._count" :the-option="leftItem2_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderHasIcon title="历年育种成效" unit="（%）" @clickRightIcon="clickRightIcon(0)"></ItemHeaderHasIcon>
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
            <ItemHeaderVue title="牦牛近12个月市场价格走势" unit="（元/公斤）">
                <template #customTitle>
                    <div class="customTitle">牦牛近12个月市场价格走势</div>
                </template>
            </ItemHeaderVue>
            <div class="content">
                <div class="rowButtons">
                    <Button_1 v-for="buttonObj in cowListButton" @click="()=>{
                        cowActiveClick(buttonObj.index)
                    }"
                              :class-names="[{active:buttonObj.index === cowActiveIndex}]">{{ buttonObj.txt }}
                    </Button_1>
                </div>
                <CustomEchartsVue :key="rightItem1_reactive._count" :the-option="rightItem1_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="乡镇牦牛养殖牧民总数Top5" unit="（户）"></ItemHeaderVue>
            <div class="content">
                <CustomEchartsVue :key="rightItem2_reactive._count" :the-option="rightItem2_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="历年牦牛产奶量" unit="（吨）"></ItemHeaderVue>
            <div class="content">
                <CustomEchartsVue :key="rightItem3_reactive._count" :the-option="rightItem3_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <ItemHeaderVue title="牦牛加工结构" unit="（吨）"></ItemHeaderVue>
            <div class="content">
                <CustomEchartsVue :key="rightItem4_reactive._count" :the-option="rightItem4_reactive"/>
            </div>
        </div>
    </div>

  <!--  作为二级页面使用  -->
    <transition name="side-slip">
        <SecondaryPageLayout
                :secondary-navigation-active-index="secondaryNavigationActive_index"
                :secondary-pages-list="secondaryPagesList"
                @back="secondaryPageLayoutShow = false"
                @secondary-navigation-click="secondaryNavigation_click"
                v-if="secondaryPageLayoutShow"
        />
    </transition>
</template>


<style lang="less" scoped>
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

