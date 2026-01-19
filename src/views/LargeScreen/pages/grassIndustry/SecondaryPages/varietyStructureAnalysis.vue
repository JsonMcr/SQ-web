<!--品种结构分析-->
<script>
export default {
  name: "varietyStructureAnalysis"
}
</script>

<script setup>
import SecondaryPageHeader from "@/views/LargeScreen/components/header/SecondaryPageHeader.vue";
import CustomEchartsVue from "@/components/echarts/customEcharts.vue";

import {
  item_1,
  item_2,
  item_3,
  item_4,
  item_5,
  item_6,
  item_7,
  item_8,
  item_9,
  item_10
} from "@/assets/echartsOption/SecondaryPage/grassIndustry.js";
import {
  getOatTradingTrends,
  getVarietyPlantingAreaAndYieldInventory,
  getTrendOfAlkaliGrassTrading,
  getVarietyPlantingAreaDistribution,

} from "@/api/LargeScreen/index.js";

const item_1_reactive = reactive(item_1);
const item_2_reactive = reactive(item_2);
const item_3_reactive = reactive(item_3);
const item_4_reactive = reactive(item_4);
const item_5_reactive = reactive(item_5);
const item_6_reactive = reactive(item_6);
const item_7_reactive = reactive(item_7);
const item_8_reactive = reactive(item_8);
const item_9_reactive = reactive(item_9);
const item_10_reactive = reactive(item_10);

onMounted(() => {
  getVarietyPlantingAreaAndYieldInventory().then(({
                                                    variety_name,
                                                    variety_planting_trend_obj,
                                                    varietyInventory_obj,
                                                    planting_area,
                                                    variety_yield_ton,
                                                    stock_amount,
                                                  }) => {
    item_1_reactive.series[0].data = planting_area.sort((a, b) => (b.value - a.value));

    item_2_reactive.xAxis.data = variety_planting_trend_obj.yearRange.slice(0,4);
    variety_planting_trend_obj.series.slice(0,4).forEach((obj, index) => {
      item_2_reactive.series[index].name = obj.varietyName;
      item_2_reactive.series[index].data = obj.data;
      item_2_reactive.series[index].show = true;
    })

    item_3_reactive.series[0].data = variety_yield_ton.sort((a, b) => (b.value - a.value));

    item_8_reactive.xAxis.data = varietyInventory_obj.xAxisData;
    item_8_reactive.series[0].data = varietyInventory_obj.data;

  })

  getOatTradingTrends().then(({
                                statisticalYear,
                                price_value,
                              }) => {
    item_9_reactive.xAxis.data = statisticalYear;
    item_9_reactive.series[0].data = price_value;
  })

  getTrendOfAlkaliGrassTrading().then(({
                                         statisticalYear,
                                         price_value,
                                       }) => {
    item_10_reactive.xAxis.data = statisticalYear;
    item_10_reactive.series[0].data = price_value;
  })

  getVarietyPlantingAreaDistribution().then(({seriesObj, variety_name_list}) => {
    const name_list = [item_4_reactive, item_5_reactive, item_6_reactive, item_7_reactive];
    variety_name_list.forEach((name, index) => {
      name_list[index].series[0].name = name;
      name_list[index].series[0].data = seriesObj[name].data;
      name_list[index]._variety_image = seriesObj[name].variety_image;
    })
  })
})
</script>
<template>
    <div class="varietyStructureAnalysis">
        <div class="row row_3boxes">
            <div class="_3boxes">
                <SecondaryPageHeader title="品种种植面积" unit="（万亩）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_1_reactive"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="品种种植趋势" unit="（万亩）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_2_reactive"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="品种产量" unit="（吨）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_3_reactive"/>
                </div>
            </div>
        </div>
        <div class="row row_4boxes">
            <div class="_4boxes">
                <SecondaryPageHeader :title="item_4_reactive.series[0].name" unit="（万亩）"/>
                <div class="echartsBox">
                    <img :src="item_4_reactive._variety_image" alt="">
                    <CustomEchartsVue :the-option="item_4_reactive"/>
                </div>
            </div>
            <div class="_4boxes">
                <SecondaryPageHeader :title="item_5_reactive.series[0].name" unit="（万亩）"/>

                <div class="echartsBox">
                    <img :src="item_5_reactive._variety_image" alt="">
                    <CustomEchartsVue :the-option="item_5_reactive"/>
                </div>
            </div>
            <div class="_4boxes">
                <SecondaryPageHeader :title="item_6_reactive.series[0].name" unit="（万亩）"/>

                <div class="echartsBox">
                    <img :src="item_6_reactive._variety_image" alt="">
                    <CustomEchartsVue :the-option="item_6_reactive"/>
                </div>
            </div>
            <div class="_4boxes">
                <SecondaryPageHeader :title="item_7_reactive.series[0].name" unit="（万亩）"/>

                <div class="echartsBox">
                    <img :src="item_7_reactive._variety_image" alt="">
                    <CustomEchartsVue :the-option="item_7_reactive"/>
                </div>
            </div>
        </div>
        <div class="row row_3boxes">
            <div class="_3boxes">
                <SecondaryPageHeader title="品种库存" unit="（万吨）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_8_reactive"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="燕麦交易趋势" unit="（万元）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_9_reactive"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="披碱草交易趋势" unit="（万元）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_10_reactive"/>
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.varietyStructureAnalysis {
  width: 100%;
  height: 100%;
  position: absolute;
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  justify-content: space-between;

  > .row {
    display: flex;
    width: 100%;
    height: calc(100% / 3 - 10px);
    gap: 16px;

    > div {
      padding: 10px;
      background: linear-gradient(180deg, rgba(37, 103, 251, 0) 0%, rgba(37, 103, 251, 0.2) 100%);
      border: 1px solid rgba(255, 255, 255, 0.1);

      > .echartsBox {
        width: 100%;
        height: calc(100% - 24px);
        position: relative;

        > img {
          position: absolute;
          width: 23%;
          height: 23%;
          object-fit: cover;
          border-right: 50%;
          left: 50%;
          top: 50%;
          transform: translateY(-50%) translateX(-50%);
        }
      }
    }
  }

  > .row_3boxes {
    > ._3boxes {
      width: calc(100% / 3);
      height: 100%;
    }
  }

  > .row_4boxes {
    > ._4boxes {
      width: calc(100% / 4);
      height: 100%;
    }
  }
}
</style>
