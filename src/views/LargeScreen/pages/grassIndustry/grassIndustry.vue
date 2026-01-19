<script>
export default {
  name: "grassIndustry"
}
</script>

<script setup>
import ItemHeaderVue from "@/views/LargeScreen/components/header/itemHeader.vue";
import ItemHeaderHasIcon from "@/views/LargeScreen/components/header/itemHeaderHasIcon.vue";
import CustomEchartsVue from "@/components/echarts/customEcharts.vue";
import SecondaryPageLayout from "@/views/LargeScreen/pages/grassIndustry/components/SecondaryPageLayout.vue";
import DetailsOfSubjectDistribution from "@/views/LargeScreen/components/indicator/DetailsOfSubjectDistribution.vue";
import {
  leftItem1,
  leftItem2,
  leftItem3,
  rightItem1,
  rightItem2,
  rightItem3,
  rightItem3_sum,
  rightItem4,
  mocaoListButton,
  xinagzhengListButton,
  zhogndianListButton,
  grassOverviewKyeList, grassOverviewKyes
} from "@/assets/echartsOption/grassIndustry.js";
import Button_1 from "@/views/LargeScreen/components/buttons/Button_1.vue";
import earlyWarningImg from "@/assets/images/earlyWarning.png"
import LoveThinkButton from "@/views/LargeScreen/components/buttons/loveThinkButton.vue";
import LoveThinkVue from "@/views/LargeScreen/components/video/LoveThink2.vue";
import IndicatorTop2 from "@/views/LargeScreen/components/indicator/IndicatorTop2.vue";
import IndicatorRight2 from "@/views/LargeScreen/components/indicator/IndicatorRight2.vue";
import IndicatorBottom2 from "@/views/LargeScreen/components/indicator/IndicatorBottom2.vue";
import {
  getGrassOverview,
  getOverviewOfGrasslandovertheYears,
  getOverviewOfTownshipIndustries,
  getOverviewOfTownshipIndustriesSort,
  getKeyDisasterMonitoring,
  getAnalysisOfGrassProcessing,
  getGrasslandEcologicalProtection,
  getBaseGrassYield, getKeyDisasterMonitoring_today, getAnalysisOfGrassVarieties,
} from "@/api/LargeScreen/index.js";
import secondaryPagesList from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/secondaryPages.js";
import {TransitionPresets, useTransition} from "@vueuse/core";
import {useEaseInOutSine, useRefreshData} from "@/hook/DigitalAnimation/DigitalAnimation.js";
import VideoListBottom from "@/views/LargeScreen/components/video/videoListBottom.vue";

const earlyWarningInfo = reactive({
  number: 0,
  range: ['今日', '本年']
});
const leftItem1_reactive = reactive(leftItem1);
const leftItem2_reactive = reactive(leftItem2);
const leftItem3_reactive = reactive(leftItem3);
const rightItem1_reactive = reactive(rightItem1);
const rightItem2_reactive = reactive(rightItem2);
const rightItem3_reactive = reactive(rightItem3);
const rightItem4_reactive = reactive(rightItem4);

const usable_grassland_area = ref(0);

const mocaoActiveIndex = ref(0);
const mocaoActiveUnitList = ['（万元）', '（万吨）', '（万亩）']
const mocaoActiveUnit = ref('（万元）') // 万元/万吨/万亩
const mocaoActiveClick = (index) => {
  mocaoActiveIndex.value = index;
  mocaoActiveUnit.value = mocaoActiveUnitList[index];
  leftItem1_reactive.series[0].data = overviewOfGrasslandovertheValueList[mocaoActiveIndex.value];
}

const xinagzhengActiveIndex = ref(0);
const xinagzhengUnit = ref('（万元）');
const xinagzhengActiveClick = (index) => {
  xinagzhengActiveIndex.value = index;
  xinagzhengUnit.value = mocaoActiveUnitList[index];
  // leftItem2_reactive.series[0].data = overviewOfTownshipIndustriesValueList[xinagzhengActiveIndex.value];
  getOverviewOfTownshipIndustriesSortFn();
}

const getOverviewOfTownshipIndustriesSortFn = () => {
  getOverviewOfTownshipIndustriesSort(xinagzhengListButton[xinagzhengActiveIndex.value].sortKey).then((data) => {
    const {
      township_name,
      value_list
    } = data;
    leftItem2_reactive.yAxis.data = township_name;
    leftItem2_reactive.series[0].data = value_list;
    leftItem2_reactive._count = leftItem2_reactive._count ? leftItem2_reactive._count + 1 : 1;
  })
}

const zhongdianActiveIndex = ref(1);
const zhongdianActiveIndexClick = (index) => {
  zhongdianActiveIndex.value = index;
  setKeyDisasterMonitoring();
}

// 设置重点区域灾害监测
const setKeyDisasterMonitoring = () => {
  if (zhongdianActiveIndex.value === 0) {
    getKeyDisasterMonitoring_today().then((dataList) => {
      rightItem1_reactive.series[0].data = dataList;
      earlyWarningInfo.number = dataList.reduce((Previous, Next) => {
        return Previous + Next;
      }, 0)
      rightItem1_reactive._count = rightItem1_reactive._count ? rightItem1_reactive._count + 1 : 1;
    })
  } else if (zhongdianActiveIndex.value === 1) {
    getKeyDisasterMonitoring().then((dataList) => {
      rightItem1_reactive.series[0].data = dataList;
      earlyWarningInfo.number = dataList.reduce((Previous, Next) => {
        return Previous + Next;
      }, 0)
      rightItem1_reactive._count = rightItem1_reactive._count ? rightItem1_reactive._count + 1 : 1;
    })
  }
}

const loveThinkVueShow = ref(false);
const loveThinkButtonFn = () => {
  loveThinkVueShow.value = !loveThinkVueShow.value;
}

const outputValueData = reactive({});

const overviewOfGrasslandovertheValueList = reactive([]);
const overviewOfTownshipIndustriesValueList = reactive([]);

useRefreshData(() => {
  getGrassOverview().then(data => {
    const obj = data[0];
    grassOverviewKyes.forEach(key => {
      const [source, outputValue] = useEaseInOutSine(0);
      source.value = obj[key];
      outputValueData[key] = outputValue;
    })
  })

  getOverviewOfGrasslandovertheYears().then((data) => {
    const {
      statisticalYear,
      annual_output_value,
      annual_yield,
      grass_planting_area,
    } = data;
    leftItem1_reactive.xAxis.data = statisticalYear;
    overviewOfGrasslandovertheValueList.push(annual_output_value, annual_yield, grass_planting_area);
    leftItem1_reactive.series[0].data = overviewOfGrasslandovertheValueList[mocaoActiveIndex.value];

    leftItem1_reactive._count = leftItem1_reactive._count ? leftItem1_reactive._count + 1 : 1;
  })

  // getOverviewOfTownshipIndustries().then((data) => {
  //     const {
  //       township_name,
  //       annual_output_value,
  //       annual_yield,
  //       grass_planting_area,
  //     } = data;
  //     leftItem2_reactive.yAxis.data = township_name;
  //     overviewOfTownshipIndustriesValueList.push(annual_output_value, annual_yield, grass_planting_area);
  //     leftItem2_reactive.series[0].data = overviewOfTownshipIndustriesValueList[xinagzhengActiveIndex.value];
  //   })

  getOverviewOfTownshipIndustriesSortFn();

  setKeyDisasterMonitoring();

  getAnalysisOfGrassProcessing().then((dataList) => {
    rightItem2_reactive.series[0].data = dataList;
    rightItem2_reactive._count = rightItem2_reactive._count ? rightItem2_reactive._count + 1 : 1;
  })

  getGrasslandEcologicalProtection().then(([dataList, sum_area]) => {
    rightItem3_sum.value = sum_area;
    usable_grassland_area.value = sum_area;
    rightItem3_reactive.series[0].data = dataList;
    rightItem3_reactive._count = rightItem3_reactive._count ? rightItem3_reactive._count + 1 : 1;
  })

  getBaseGrassYield().then((list) => {
    rightItem4_reactive.series[0].data = list;
    rightItem4_reactive._count = rightItem4_reactive._count ? rightItem4_reactive._count + 1 : 1;
  })

  getAnalysisOfGrassVarieties().then(data => {
    leftItem3_reactive.series.data = data;
    leftItem3_reactive._count = leftItem3_reactive._count ? leftItem3_reactive._count + 1 : 1;
  })
})

// 二级页面相关程序
const secondaryPageLayoutShow = ref(false);

const clickRightIcon = (index) => {
  if (index < 0) return
  secondaryNavigationActive_index.value = index;
  secondaryPageLayoutShow.value = true;
  const mapContainer1 = document.getElementById('map-container1');
  if (mapContainer1.style.display != 'none') {
    const timer = setTimeout(() => {
      mapContainer1.style.display = 'none';
      clearTimeout(timer)
    }, 1000)
  }
}

// 二级页面的导航点击在这里处理
const secondaryNavigationActive_index = ref(0);
const secondaryNavigation_click = (index) => {
  secondaryNavigationActive_index.value = index;
}

const detailsOfSubjectDistributionShow = ref(false);
const detailsOfSubjectDistributionInfo = ref({
  title: "德荣马草牧业现代农业园",
  typeName: '综合性园区',
  park_type: '饲料种植',
  contentTxt: '石渠县生态草牧业现代农业园区以“饲草”“牦牛”为主导产业，以打造“青藏高原草牧业高质量发展示范区”为总体定位，立足川青藏三省交界区位特点与高寒牧区资源禀赋，聚焦生态保护与产业发展协同核心诉求，建设集生态屏障巩固、优质牧草供给、牦牛良种繁育、草牧种业技术攻关、牦牛养殖规模提升与牧区产业振兴于一体的全产业链示范园区。 业高质量发展态势，助力黄河上游生态保护与高质量发展。 力争2025年创建甘孜州三星级现代农业园区，2026年创建四川省三星级现代农业园区。'
});

const clickMarkerFn = (info) => {
  if (info.alt === "德荣马乡石渠现代草业园") {
    detailsOfSubjectDistributionShow.value = true;
  } else {
    detailsOfSubjectDistributionShow.value = false;
  }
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
        <IndicatorTop2 :output-value-data="outputValueData" :list="grassOverviewKyeList"/>
        <!--        基地分布-->
        <IndicatorRight2 @clickMarker="clickMarkerFn" :click-right-icon="clickRightIcon" @setVideoURL="setVideoURLFn"/>
        <!--        下布局样式-->
        <IndicatorBottom2/>
        <!--        爱思按钮-->
        <LoveThinkButton @click="loveThinkButtonFn"/>
        <!--            地图打点点击后的详情-->
        <transition name="scale-fade">
            <DetailsOfSubjectDistribution
                    @typeButtonClick="clickRightIcon(2)"
                    @close="detailsOfSubjectDistributionShow = false"
                    :info="detailsOfSubjectDistributionInfo"
                    v-if="detailsOfSubjectDistributionShow"/>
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
        <div class="itemBox itemBox_Row_1">
            <ItemHeaderVue title="历年牧草产业概况" :unit="mocaoActiveUnit"/>
            <div class="content">
                <div class="rowButtons">
                    <Button_1 v-for="buttonObj in mocaoListButton" @click="()=>{
                        mocaoActiveClick(buttonObj.index)
                    }"
                              :class-names="[{active:buttonObj.index === mocaoActiveIndex}]">{{ buttonObj.txt }}
                    </Button_1>
                </div>
                <CustomEchartsVue :key="leftItem1_reactive._count" :the-option="leftItem1_reactive"/>
            </div>
        </div>
        <div class="itemBox itemBox_Row_2">
            <ItemHeaderVue title="乡镇产业概况" :unit="xinagzhengUnit"/>
            <div class="content">
                <div class="rowButtons">
                    <Button_1 v-for="buttonObj in xinagzhengListButton" @click="()=>{
                        xinagzhengActiveClick(buttonObj.index)
                    }"
                              :class-names="[{active:buttonObj.index === xinagzhengActiveIndex}]">{{ buttonObj.txt }}
                    </Button_1>
                </div>
                <CustomEchartsVue :key="leftItem2_reactive._count" :the-option="leftItem2_reactive"/>
            </div>
        </div>
        <div class="itemBox itemBox_Row_1">
            <ItemHeaderHasIcon title="牧草品种分析" unit="（万亩）" @clickRightIcon="clickRightIcon(0)"/>
            <div class="content">
                <CustomEchartsVue :key="leftItem3_reactive._count" :the-option="leftItem3_reactive"/>
            </div>
        </div>
    </div>
    <div class="rightBox box">
        <div class="itemBox itemBox_Row_1">
            <ItemHeaderHasIcon title="重点区域灾害监测" unit="（次）" @clickRightIcon="clickRightIcon(3)"/>
            <div class="content">
                <div class="rowButtons">
                    <Button_1 v-for="buttonObj in zhogndianListButton" @click="()=>{
                        zhongdianActiveIndexClick(buttonObj.index)
                    }"
                              :class-names="[{active:buttonObj.index === zhongdianActiveIndex}]">{{ buttonObj.txt }}
                    </Button_1>
                </div>
                <div class="earlyWarningBox">
                    <div class="earlyWarningInfoBox">
                        <img :src="earlyWarningImg" alt="预警图片">
                        <p class="txt">{{ earlyWarningInfo.range[zhongdianActiveIndex] }}共预警</p>
                        <p class="number">{{ earlyWarningInfo.number }}</p>
                    </div>
                    <div class="earlyWarningEchartsBox">
                        <CustomEchartsVue :key="rightItem1_reactive._count" :the-option="rightItem1_reactive"/>
                    </div>
                </div>
            </div>
        </div>
        <div class="itemBox itemBox_Row_1">
            <ItemHeaderHasIcon title="牧草加工分析" unit="（万吨）" @clickRightIcon="clickRightIcon(1)"/>
            <div class="content">
                <CustomEchartsVue :key="rightItem2_reactive._count" :the-option="rightItem2_reactive"/>
            </div>
        </div>
        <div class="itemBox itemBox_Row_1">
            <ItemHeaderVue title="草场生态保护" unit="（万亩）" @clickRightIcon="clickRightIcon(4)"/>
            <div class="content">
                <div class="contentBox">
                    <div class="rowTitle">
                        <span class="title">全县可利用草场总面积</span>
                        <span class="title_bold">{{ usable_grassland_area }} 万亩</span>
                    </div>
                    <div class="twoContent">
                        <CustomEchartsVue :key="rightItem3_reactive._count" :the-option="rightItem3_reactive"/>
                    </div>
                </div>
            </div>
        </div>
        <div class="itemBox itemBox_Row_1">
            <ItemHeaderVue title="基地牧草产量分析" unit="（万吨）"/>
            <div class="content">
                <CustomEchartsVue :key="rightItem4_reactive._count" :the-option="rightItem4_reactive"/>
            </div>
        </div>
    </div>

  <!--    作为二级页面使用-->
  <!--    <transition name="scale-fade">-->
    <transition name="side-slip">
        <SecondaryPageLayout
                :secondary-navigation-active-index="secondaryNavigationActive_index"
                :secondary-pages-list="secondaryPagesList"
                @back="secondaryPageLayoutShow = false"
                @secondary-navigation-click="secondaryNavigation_click"
                v-if="secondaryPageLayoutShow"

        ></SecondaryPageLayout>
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
  > .itemBox_Row_1 {
    width: 100%;
    height: calc(100% / 4);
  }

  > .itemBox_Row_2 {
    width: 100%;
    height: calc(100% / 2);
  }

  > .itemBox {
    width: 100%;
    position: relative;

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

      > .earlyWarningBox {
        width: 100%;
        height: 100%;
        padding-top: 30px;
        display: flex;

        > .earlyWarningInfoBox {
          text-align: center;
          width: 100px;
          height: 100%;
          background: linear-gradient(180deg, rgba(252, 64, 6, 0.3) 0%, rgba(252, 64, 6, 0) 100%);
          border-radius: 2px;
          border: 1px solid;
          border-image: linear-gradient(180deg, rgba(252, 64, 6, 0.5), rgba(252, 64, 6, 0)) 1 1;
          padding-top: 18px;
          border-bottom: none;

          > img {
            width: 50px;
            height: auto;
          }

          > .txt {
            font-family: Source Han Sans CN, Source Han Sans CN, serif;
            font-weight: 400;
            font-size: 14px;
            color: #FFFFFF;
            margin: 10px 0 10px 0;
          }

          > .number {
            font-family: DIN, DIN, serif;
            font-weight: bold;
            font-size: 20px;
            color: #FC4007;
            margin: 10px 0 10px 0;
          }
        }

        > .earlyWarningEchartsBox {
          height: 100%;
          flex: 1;
        }
      }

      > .contentBox {
        width: 100%;
        height: 100%;
        padding: 10px;
        display: flex;
        flex-direction: column;
        background-color: rgba(11, 217, 233, 0.1);

        > .rowTitle {
          width: 100%;
          display: flex;
          padding: 0 0 8px 20px;
          color: #FFFFFF;

          > .title {
            font-family: Source Han Sans CN, Source Han Sans CN, serif;
            font-weight: 400;
            font-size: 14px;
          }

          > .title_bold {
            font-family: Source Han Sans CN, Source Han Sans CN, serif;
            font-weight: bold;
            font-size: 14px;
            padding-left: 4px;
          }
        }

        > .twoContent {
          width: 100%;
          flex: 1;
        }
      }
    }
  }
}


</style>
