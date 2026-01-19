<!--牧草加工销售-->
<script>
export default {
  name: "grassProcessingAndSales"
}
</script>

<script setup>
import SecondaryPageHeader from "@/views/LargeScreen/components/header/SecondaryPageHeader.vue";
import CustomEchartsVue from "@/components/echarts/customEcharts.vue";

import {
  item_1_1,
  item_1_2,
  item_1_3,
  item_1_4,
  item_1_5,
  item_1_6,
  item_1_7,
  item_1_8,
  item_1_9
} from "@/assets/echartsOption/SecondaryPage/grassIndustry.js";
import Button_1 from "@/views/LargeScreen/components/buttons/Button_1.vue";
import {
  getDifferentTypesOfForageOverTheYears,
  getMonthlyFreshGrass,
  getOutputValueAndYieldOfGrassInTownsAndVillages,
  getTop5MainProcessingQuantities,
  getStructureOfGrassSalesInTheEntireCounty,
  getTotalAnnualGrassProduction,
  getYearFreshGrass, getMonthHayGrass, getYearHayGrass
} from "@/api/LargeScreen/index.js";

const freshGrassListButton = [
  {
    txt: '月度',
    index: 0
  },
  {
    txt: '年度',
    index: 1
  },
]

const freshGrassActiveIndex = ref(0);

const freshGrassActiveIndexClick = (index) => {
  freshGrassActiveIndex.value = index;
  getFreshGrassYearOrMonth();
}

// 获取鲜草年或月数据
const getFreshGrassYearOrMonth = () => {
  if (freshGrassActiveIndex.value === 0) {
    getMonthlyFreshGrass().then(({
                                   statistical_month,
                                   fresh_grass_price_yuan_per_ton
                                 }) => {
      item_1_3_reactive.xAxis.data = statistical_month;
      item_1_3_reactive.series[0].data = fresh_grass_price_yuan_per_ton;
    })
  } else if (freshGrassActiveIndex.value === 1) {
    getYearFreshGrass().then(({
                                statisticalYear,
                                fresh_grass_price_yuan_per_ton
                              }) => {
      item_1_3_reactive.xAxis.data = statisticalYear;
      item_1_3_reactive.series[0].data = fresh_grass_price_yuan_per_ton;
    })
  }
}

const processingGrassListButton = [
  {
    txt: '月度',
    index: 0
  },
  {
    txt: '年度',
    index: 1
  },
]

const processingGrassActiveIndex = ref(0);

const processingGrassActiveIndexClick = (index) => {
  processingGrassActiveIndex.value = index;
  getProcessingGrassYearOrMonth();
}

// 获取加工草年或月数据
const getProcessingGrassYearOrMonth = () => {
  if (processingGrassActiveIndex.value === 0) {
    getMonthHayGrass().then(({
                               statistical_month,
                               hay_grass_price_yuan_per_ton
                             }) => {
      item_1_6_reactive.xAxis.data = statistical_month;
      item_1_6_reactive.series[0].data = hay_grass_price_yuan_per_ton;
    })
  } else if (processingGrassActiveIndex.value === 1) {
    getYearHayGrass().then(({
                              statisticalYear,
                              dry_grass_price_yuan_per_ton
                            }) => {
      item_1_6_reactive.xAxis.data = statisticalYear;
      item_1_6_reactive.series[0].data = dry_grass_price_yuan_per_ton;
    })
  }
}

const item_1_1_reactive = reactive(item_1_1);
const item_1_2_reactive = reactive(item_1_2);
const item_1_3_reactive = reactive(item_1_3);
const item_1_4_reactive = reactive(item_1_4);
const item_1_5_reactive = reactive(item_1_5);
const item_1_6_reactive = reactive(item_1_6);
const item_1_7_reactive = reactive(item_1_7);
const item_1_8_reactive = reactive(item_1_8);
const item_1_9_reactive = reactive(item_1_9);
onMounted(() => {
  getTotalAnnualGrassProduction().then(({
                                          statisticalYear,
                                          total_pasture_yield_ton,
                                        }) => {
    item_1_1_reactive.xAxis.data = statisticalYear;
    item_1_1_reactive.series[0].data = total_pasture_yield_ton;
  })

  getOutputValueAndYieldOfGrassInTownsAndVillages().then(({

                                                            township_name,
                                                            pasture_variety_output_value,
                                                            pasture_variety_output_yield,
                                                          }) => {

    item_1_2_reactive.xAxis.data = township_name;
    item_1_2_reactive.series[0].data = pasture_variety_output_value;
    item_1_5_reactive.xAxis.data = township_name;
    item_1_5_reactive.series[0].data = pasture_variety_output_yield;
  })

  getFreshGrassYearOrMonth();
  getProcessingGrassYearOrMonth();

  getDifferentTypesOfForageOverTheYears().then(({
                                                  statisticalYear,
                                                  processed_grass_yield_wan_ton,
                                                  fresh_grass_yield_wan_ton,
                                                  processed_grass_output_value_wan_yuan,
                                                  fresh_grass_output_value_wan_yuan,
                                                }
  ) => {
    item_1_4_reactive.xAxis.data = statisticalYear;
    item_1_4_reactive.series[0].data = processed_grass_yield_wan_ton;
    item_1_4_reactive.series[1].data = fresh_grass_yield_wan_ton;

    item_1_7_reactive.xAxis.data = statisticalYear;
    item_1_7_reactive.series[0].data = processed_grass_output_value_wan_yuan;
    item_1_7_reactive.series[1].data = fresh_grass_output_value_wan_yuan;
  })

  getTop5MainProcessingQuantities().then(({
                                            enterprise_name,
                                            processed_yield,
                                          }) => {
    item_1_8_reactive.yAxis.data = enterprise_name;
    item_1_8_reactive.series[0].data = processed_yield;
  })

  getStructureOfGrassSalesInTheEntireCounty().then(({
                                                      list
                                                    }) => {
    item_1_9_reactive.series[0].data = list.sort((a, b) => (b.value - a.value));
  })
})

</script>
<template>
    <div class="grassProcessingAndSales">
        <div class="row row_3boxes">
            <div class="_3boxes">
                <SecondaryPageHeader title="历年牧草总产量" unit="（万吨）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_1_1_reactive"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="乡镇牧草产值" unit="（万元）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_1_2_reactive"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="鲜草销售均价" unit="（元/吨）"/>
                <div class="echartsBox">
                    <div class="rowButtons">
                        <Button_1 v-for="buttonObj in freshGrassListButton" @click="()=>{
                        freshGrassActiveIndexClick(buttonObj.index)
                    }"
                                  :class-names="[{active:buttonObj.index === freshGrassActiveIndex}]">{{
                            buttonObj.txt
                            }}
                        </Button_1>
                    </div>
                    <CustomEchartsVue :the-option="item_1_3_reactive"/>
                </div>
            </div>
        </div>
        <div class="row row_3boxes">
            <div class="_3boxes">
                <SecondaryPageHeader title="历年不同类型牧草产量" unit="（万吨）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_1_4_reactive"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="乡镇牧草产量" unit="（万吨）"/>

                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_1_5_reactive"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="加工草销售均价" unit="（元/吨）"/>

                <div class="echartsBox">
                    <div class="rowButtons">
                        <Button_1 v-for="buttonObj in processingGrassListButton" @click="()=>{
                        processingGrassActiveIndexClick(buttonObj.index)
                    }"
                                  :class-names="[{active:buttonObj.index === processingGrassActiveIndex}]">{{
                            buttonObj.txt
                            }}
                        </Button_1>
                    </div>
                    <CustomEchartsVue :the-option="item_1_6_reactive"/>
                </div>
            </div>
        </div>
        <div class="row row_3boxes">
            <div class="_3boxes">
                <SecondaryPageHeader title="历年不同类型牧草产值" unit="（千万）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_1_7_reactive"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="主体加工量Top5" unit="（万吨）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_1_8_reactive"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="全县牧草销售额结构" unit="（万元）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_1_9_reactive"/>
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.grassProcessingAndSales {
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
        position: relative;
        width: 100%;
        height: calc(100% - 24px);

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
