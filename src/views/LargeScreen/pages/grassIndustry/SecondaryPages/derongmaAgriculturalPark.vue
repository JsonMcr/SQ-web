<script>
export default {
  name: "derongmaAgriculturalPark",
};
</script>

<script setup>
import SecondaryPageHeader from "@/views/LargeScreen/components/header/SecondaryPageHeader.vue";
import TodayWarningItemRow
  from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/components/todayWarningItemRow.vue";
import CustomEchartsVue from "@/components/echarts/customEcharts.vue";
import RealTimeMeteorologicalMonitoring
  from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/components/RealTimeMeteorologicalMonitoring.vue";
import SmartLoT from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/components/SmartLoT.vue";
import IndicatorRight2_derongma from "@/views/LargeScreen/components/indicator/IndicatorRight2_derongma.vue";
import PlotDetailsPopup from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/components/PlotDetailsPopup.vue";
// import IndicatorRight2_derongma_2 from "@/views/LargeScreen/components/indicator/IndicatorRight2_derongma_2.vue";
import { item_3_2, item_3_3 } from "@/assets/echartsOption/SecondaryPage/grassIndustry.js";
import {
  getDERONGMAParkOverview,
  getDERONGMAPestAnalysis,
  getDERONGMATodayWwarning,
  getAgriculturalAnalysis
} from "@/api/LargeScreen/index.js";
import { formatNumber_flot1 } from "@/utils/number.js";
import { useEaseInOutSine } from "@/hook/DigitalAnimation/DigitalAnimation.js";
import { formatNumber_int } from "@/utils/number.js";
import MaskVue from "@/views/LargeScreen/components/Mask/index.vue";
import { useMars3dMap, derongmaMapObj } from "@/views/LargeScreen/components/MapBox/Mars3dBox/hooks/useMars3dMap";
import dayjs from 'dayjs';

useMars3dMap({
  id: "map-container-drm",
  provideMapName: "mars3dMapInstance_drm",
  hiddenTownLayer: true,
  // center: { lat: 32.969843, lng: 97.951123, alt: 3824.1, heading: 360, pitch: -36.3 },
  center: { lat: 32.969554, lng: 97.963887, alt: 4416.6, heading: 345.7, pitch: -38 },
  cameraController: {
    minimumZoomDistance: 1000,
    maximumZoomDistance: 9000,
  },
},true);

const parkOverviewList = reactive([
  {
    name: "草场面积(亩)",
    value: 30000,
  },
  {
    name: "牧草产量(万吨)",
    value: 100.8,
  },
  {
    name: "牧草存量(万吨)",
    value: 23.5,
  },
  {
    name: "地块数量(块)",
    value: 123,
  },
  {
    name: "种植品种(个)",
    value: 4,
  },
  {
    name: "种植计划(条)",
    value: 520,
  },
]);

const item_3_2_reactive = reactive(item_3_2);
const item_3_3_reactive = reactive(item_3_3);

const todayWarningItemRowList = ref([]);

const [todayWarningItemRowList_length_source, todayWarningItemRowList_length_outputValue] = useEaseInOutSine(0);

const keys = ["pasture_area_mu", "pasture_yield_ton", "pasture_stock_ton", "parcel_count", "variety_count", "planting_plan_count"];
onMounted(() => {
  getDERONGMAParkOverview().then((data) => {
    keys.forEach((key, index) => {
      const [source, outputValue] = useEaseInOutSine(0);
      parkOverviewList[index].value = outputValue;
      source.value = data[key];
    });
  });

  getDERONGMAPestAnalysis().then((list) => {
    item_3_2_reactive.series[0].data = list;
  });

  getDERONGMATodayWwarning().then((list) => {
    todayWarningItemRowList_length_source.value = list.length;
    todayWarningItemRowList.value = list?.sort((a, b) => {
      const timestampA = dayjs(a.time).valueOf();
      const timestampB = dayjs(b.time).valueOf();
      // 处理无效日期
      if (isNaN(timestampA) && isNaN(timestampB)) return 0;
      if (isNaN(timestampA)) return 1; // 无效的在后
      if (isNaN(timestampB)) return -1; // 有效的在前

      return timestampB - timestampA; // 降序
    });
  });
  getAgriculturalAnalysis().then(({ statisticalYearList, seriesObj }) => {
    item_3_3_reactive.legend.data = statisticalYearList;
    statisticalYearList.forEach((year, index) => {
      const seriesData = item_3_3_reactive.series[index];
      if (seriesData) {
        seriesData.name = year;
        seriesData.data = seriesObj[year];
      }
    });
  });
});

const foldUp = ref(false);

const emits = defineEmits(['foldUp'])
const foldUpFn = () => {
  foldUp.value = !foldUp.value;
  if (foldUp.value) {
    derongmaMapObj.mapInstance.setCameraView(
      {
        "lat": 33.015968,
        "lng": 97.95218,
        "alt": 5109.4,
        "heading": 293.5,
        "pitch": -83.7
      }
    )
  } else {
    derongmaMapObj.mapInstance.setCameraView({ lat: 32.969554, lng: 97.963887, alt: 4416.6, heading: 345.7, pitch: -38 })
  }

  emits('foldUp', foldUp.value);
}

const showDetailsPopup = ref(false);

const showDetailsPopupFn = (plot_name_foreignkey_id) => {
  showDetailsPopup.value = true;
}
</script>
<template>
  <div id="map-container-drm" class="map-container"></div>
  <MaskVue :fold-up="foldUp" />
  <div class="leftBox" :class="{ foldUp: foldUp }">
    <div class="itemBox">
      <SecondaryPageHeader title="园区概况" />
      <div class="contentBox flex">
        <div class="overview_item_box" v-for="item in parkOverviewList">
          <div class="overview_item">
            <div class="value">{{ formatNumber_flot1(item.value) }}</div>
            <div class="name">{{ item.name }}</div>
          </div>
        </div>
      </div>
    </div>
    <div class="itemBox">
      <SecondaryPageHeader title="虫害分析" />
      <div class="contentBox">
        <CustomEchartsVue :the-option="item_3_2_reactive" />
      </div>
    </div>
    <div class="itemBox">
      <SecondaryPageHeader title="农事分析" unit="（条）" />
      <div class="contentBox">
        <CustomEchartsVue :the-option="item_3_3_reactive" />
      </div>
    </div>
  </div>
  <IndicatorRight2_derongma :fold-up="foldUp" :call-fn="showDetailsPopupFn" />
  <!--  <IndicatorRight2_derongma_2 />-->
  <div class="rightBox" :class="{ foldUp: foldUp }">
    <div class="itemBox">
      <SecondaryPageHeader title="今日预警">
        <template #warning>{{ formatNumber_int(todayWarningItemRowList_length_outputValue) }}个</template>
      </SecondaryPageHeader>
      <div class="contentBox">
        <TodayWarningItemRow :list="todayWarningItemRowList" />
      </div>
    </div>
    <div class="itemBox">
      <SecondaryPageHeader title="气象实时监测" />
      <div class="contentBox">
        <RealTimeMeteorologicalMonitoring />
      </div>
    </div>
    <div class="itemBox">
      <SecondaryPageHeader title="智慧物联" />
      <div class="contentBox">
        <SmartLoT />
      </div>
    </div>
  </div>
  <div class="buttonBox"></div>
  <!--  侧滑按钮-->
  <div class="button" :class="{ foldUp: foldUp }" @click="foldUpFn"></div>

  <!--    地块弹框点击详情后出现的弹框-->
  <transition name="scale-fade">
    <PlotDetailsPopup v-if="showDetailsPopup" @close="showDetailsPopup = false" />
  </transition>
</template>

<style lang="less" scoped>
.leftBox.foldUp {
  transform: translateX(-100%);
  opacity: 0;
}

.leftBox {
  height: 100%;
  width: 440px;
  position: absolute;
  left: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 15px;
  z-index: 1;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  >.itemBox {
    padding: 10px;
    background: linear-gradient(180deg, rgba(37, 103, 251, 0) 0%, rgba(37, 103, 251, 0.2) 100%);
    border: 1px solid rgba(255, 255, 255, 0.1);
    width: 100%;
    height: calc(100% / 3);

    >.contentBox.flex {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      /* 3列 */
      grid-template-rows: repeat(2, 1fr);
      /* 2行 */

      >.overview_item_box {
        display: flex;
        align-items: center;
        justify-content: center;

        >.overview_item {
          width: 100%;
          height: 100%;
          background-image: url("@/assets/images/largeScreen/园区概况.png");
          background-position: center -20px;
          background-repeat: no-repeat;
          background-size: auto 100%;
          position: relative;

          >.value {
            font-family: DIN, DIN Black, DIN Black, serif;
            font-weight: 400;
            font-size: 24px;
            color: #13e6f6;
            text-align: center;
            position: absolute;
            top: 20px;
            width: 100%;
          }

          >.name {
            font-family: Source Han Sans CN, Source Han Sans CN, serif;
            font-weight: 400;
            font-size: 14px;
            color: #ebf8ff;
            text-align: center;
            position: absolute;
            bottom: 0;
            width: 100%;
          }
        }
      }
    }

    >.contentBox {
      width: 100%;
      height: calc(100% - 24px);
    }
  }
}

.rightBox.foldUp {
  transform: translateX(100%);
  opacity: 0;
}

.rightBox {
  height: 100%;
  width: 440px;
  position: absolute;
  right: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 15px;
  z-index: 1;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  >.itemBox {
    padding: 10px;
    background: linear-gradient(180deg, rgba(37, 103, 251, 0) 0%, rgba(37, 103, 251, 0.2) 100%);
    border: 1px solid rgba(255, 255, 255, 0.1);
    width: 100%;
    height: calc(100% / 3);

    >.contentBox {
      width: 100%;
      height: calc(100% - 24px);
    }
  }
}

.buttonBox {
  height: 104px;
  width: calc(100% - 460px - 460px);
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  justify-content: space-between;
  background-image: url("@/assets/images/largeScreen/indicator/bottomBack.png");
  background-size: 101% 104px;
  background-position: center bottom;
  background-repeat: no-repeat;
  z-index: 1;
}

.map-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  // z-index: 0;

  :deep(.customHeader){
    background-image: url("@/assets/images/largeScreen/headerBG_2.png");
    background-size: auto 100%;
    background-repeat: no-repeat;
    background-position: center 1px;
  }
}

//transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
.button {
  width: 26px;
  height: 42px;
  position: absolute;
  right: 460px;
  top: 20px;
  transform: translateY(-50%) rotateY(0deg);
  transition: left, right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  background-image: url("@/assets/images/largeScreen/Buttons/arrow_2.png");
  background-size: 100% 100%;
  cursor: pointer;
  z-index: 10;
}

.button.foldUp {
  right: 20px;
  transform: translateY(-50%) rotateY(180deg);
}
</style>

<style lang="less">
.process_btn_1 {
  background: linear-gradient(85deg, #1dc4fc 0%, #1a66ff 100%);
  border-radius: 1.04167vw 1.04167vw 1.04167vw 1.04167vw !important;
  color: white !important;
}

.box_5 {
  width: 340px;
  height: 378px;
}

.flex-row {
  display: flex;
}

.section_1 {
  background-color: rgba(4, 11, 23, 1);
  width: 100%;
  height: 100%;
  border: 1px solid rgba(34, 96, 236, 1);
  margin-top: 18px;
}

.text-wrapper_10 {
  height: 43px;
  background: url(https://lanhu-oss-proxy.lanhuapp.com/psbf1td1q6vu5y16f6ai6y1rla5vypa3rqg0cd5e3b3-a0cd-412a-93e3-e809541e910d) 100% no-repeat;
  background-size: 100% 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.text_24 {
  background-image: linear-gradient(180deg, rgba(153, 208, 255, 1) 0, rgba(153, 208, 255, 1) 0, rgba(255, 255, 255, 1) 100%, rgba(255, 255, 255, 1) 100%);
  width: 97px;
  height: 18px;
  overflow-wrap: break-word;
  color: rgba(229, 235, 255, 1);
  font-size: 18px;
  font-family: SourceHanSansCN-Regular;
  font-weight: normal;
  text-align: center;
  white-space: nowrap;
  line-height: 18px;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.image-text_1 {
  width: 94px;
  height: 24px;
  margin: 13px 0 0 21px;
  display: flex;
  align-items: center;
}

.image_8 {
  width: 15px;
  height: 24px;
}

.text-group_1 {
  width: 69px;
  height: 16px;
  overflow-wrap: break-word;
  color: rgba(229, 235, 255, 1);
  font-size: 16px;
  font-family: SourceHanSansCN-Regular;
  font-weight: normal;
  text-align: left;
  white-space: nowrap;
  line-height: 16px;
  margin-top: 4px;
}

.text-wrapper {
  width: 243px;
  height: 14px;
  overflow-wrap: break-word;
  font-size: 0;
  font-family: SourceHanSansCN-Regular;
  font-weight: normal;
  text-align: left;
  white-space: nowrap;
  line-height: 14px;
  margin: 9px 0 0 45px;
}

.text_label {
  width: 243px;
  height: 14px;
  overflow-wrap: break-word;
  color: rgba(133, 141, 167, 1);
  font-size: 14px;
  font-family: SourceHanSansCN-Regular;
  font-weight: normal;
  text-align: left;
  white-space: nowrap;
  line-height: 14px;
}

.text_value {
  width: 243px;
  height: 14px;
  overflow-wrap: break-word;
  color: rgba(19, 230, 246, 1);
  font-size: 14px;
  font-family: SourceHanSansCN-Regular;
  font-weight: normal;
  text-align: left;
  white-space: nowrap;
  line-height: 14px;
}

.box_6 {
  background-color: rgba(26, 46, 207, 0.14);
  height: 106px;
  width: 165px;
  position: relative;
}

.image-wrapper_5 {
  width: 165px;
  height: 9px;
}

.box_7 {
  background-color: rgba(26, 46, 207, 1);
  position: absolute;
  left: 4px;
  top: 5px;
  width: 157px;
  height: 98px;
}

.box_8 {
  width: 206px;
  height: 106px;
  margin-top: 1px;
}
</style>
