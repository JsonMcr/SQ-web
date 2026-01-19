<script>
export default {
  name: "YakBreedingAndSales"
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
  item_10,
  item_11,
} from "@/assets/echartsOption/SecondaryPage/yakBreedingAndSales.js";
import {
  getAnalysisOfColumnStructure,
  getAnalysisOfSlaughterStructure,
  getAnalysisOfTheNumberOfYakBreeders,
  getAnnualAverageIncomeAnalysis,
  getAnnualAverageInventoryOfYaks,
  getAnnualAverageOfYakFarmers,
  getCostAnalysisOfYakBreeding,
  getRankingOfInventoryInYaniuTownship,
  getTop5YaksInStock,
  getTop5YakTownshipOutputValues,
  getYakInventoryAndSlaughter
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
const item_11_reactive = reactive(item_11);

onMounted(() => {
  getAnalysisOfSlaughterStructure().then(list => {
    item_9_reactive.series[0].data = list;
  })

  getAnalysisOfColumnStructure().then(list => {
    item_5_reactive.series[0].data = list;
  })

  getTop5YaksInStock().then(({
                               township_name,
                               avg_stock_per_household
                             }) => {
    item_6_reactive.yAxis.data = township_name;
    item_6_reactive.series[0].data = avg_stock_per_household;
  })

  getYakInventoryAndSlaughter().then(({
                                        enterprise_name,
                                        avg_stock,
                                        annual_slaughter
                                      }) => {
    item_3_reactive.xAxis.data = enterprise_name;
    item_3_reactive.series[0].data = annual_slaughter;
    item_3_reactive.series[1].data = avg_stock;
  })

  getTop5YakTownshipOutputValues().then(({
                                           township_name,
                                           yak_breeding_output_value,
                                         }) => {
    item_4_reactive.yAxis.data = township_name;
    item_4_reactive.series[0].data = yak_breeding_output_value;
  })

  getAnnualAverageInventoryOfYaks().then((list) => {
    item_1_reactive.series[0].data = list.sort((a, b) => (b.value - a.value));
  })

  getAnalysisOfTheNumberOfYakBreeders().then(({
                                                township_name,
                                                breeders_households
                                              }) => {
    item_2_reactive.xAxis.data = township_name;
    item_2_reactive.series[0].data = breeders_households;
  })

  getAnnualAverageIncomeAnalysis().then(({
                                           enterprise_name,
                                           enterprise_avg_income
                                         }) => {
    item_7_reactive.xAxis.data = enterprise_name;
    item_7_reactive.series[0].data = enterprise_avg_income;
  })

  getRankingOfInventoryInYaniuTownship().then(({
                                                 township_name,
                                                 yak_stock
                                               }) => {
    item_8_reactive.yAxis.data = township_name;
    item_8_reactive.series[0].data = yak_stock;
  })

  getAnnualAverageOfYakFarmers().then(({
                                         statisticalYear,
                                         avg_income
                                       }) => {
    item_10_reactive.xAxis.data = statisticalYear;
    item_10_reactive.series[0].data = avg_income;
  })

  getCostAnalysisOfYakBreeding().then(({
                                         feed_supp_cost,
                                         vaccine_medical_cost,
                                         labor_other_cost
                                       }) => {
    item_11_reactive.series[0].label.formatter = feed_supp_cost + '';
    item_11_reactive.series[0].tooltip.formatter = feed_supp_cost + '万元';
    item_11_reactive.series[1].label.formatter = vaccine_medical_cost + '';
    item_11_reactive.series[1].tooltip.formatter = vaccine_medical_cost + '万元';
    item_11_reactive.series[2].label.formatter = labor_other_cost + '';
    item_11_reactive.series[2].tooltip.formatter = labor_other_cost + '万元';
  })
})
</script>
<template>
    <div class="yakBreedingAndSales grid-container">
        <div class="itemBox">
            <SecondaryPageHeader title="牦牛近一年年均存栏分析" unit="（万头）"/>
            <div class="echartsBox">
                <CustomEchartsVue :the-option="item_1_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <SecondaryPageHeader title="乡镇牦牛养殖户数量分析" unit="（户）"/>
            <div class="echartsBox">
                <CustomEchartsVue :the-option="item_2_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <SecondaryPageHeader title="养殖企业年均存栏/出栏分析" unit="（头）"/>
            <div class="echartsBox">
                <CustomEchartsVue :the-option="item_3_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <SecondaryPageHeader title="乡镇产值Top5" unit="（万元）"/>
            <div class="echartsBox">
                <CustomEchartsVue :the-option="item_4_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <SecondaryPageHeader title="牦牛近一年入栏结构分析" unit="（万头）"/>
            <div class="echartsBox">
                <CustomEchartsVue :the-option="item_5_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <SecondaryPageHeader title="乡镇牦牛养殖户户均存栏Top5" unit="（头）"/>
            <div class="echartsBox">
                <CustomEchartsVue :the-option="item_6_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <SecondaryPageHeader title="养殖企业年均收益分析" unit="（万元）"/>
            <div class="echartsBox">
                <CustomEchartsVue :the-option="item_7_reactive"/>
            </div>
        </div>
        <div class="itemBox span-two-rows">
            <SecondaryPageHeader title="乡镇存栏排行" unit="（万头）"/>
            <div class="echartsBox">
                <CustomEchartsVue :the-option="item_8_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <SecondaryPageHeader title="牦牛年出栏结构分析" unit="（万头）"/>
            <div class="echartsBox">
                <CustomEchartsVue :the-option="item_9_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <SecondaryPageHeader title="养殖户年均收益分析" unit="（万元）"/>
            <div class="echartsBox">
                <CustomEchartsVue :the-option="item_10_reactive"/>
            </div>
        </div>
        <div class="itemBox">
            <SecondaryPageHeader title="养殖企业年均养殖成本分析" unit="（万元）"/>
            <div class="echartsBox">
                <CustomEchartsVue :the-option="item_11_reactive"/>
            </div>
        </div>
    </div>
</template>


<style scoped>
.yakBreedingAndSales {
    width: 100%;
    height: 100%;
    position: relative;

    > .itemBox {
        padding: 10px;
        background: linear-gradient(180deg, rgba(37, 103, 251, 0) 0%, rgba(37, 103, 251, 0.2) 100%);
        border: 1px solid rgba(255, 255, 255, 0.1);

        > .echartsBox {
            width: 100%;
            height: calc(100% - 24px);
        }
    }
}

.grid-container {
    display: grid;
    grid-template-columns: repeat(4, 1fr); /* 创建4列 */
    /*grid-template-rows: repeat(3, calc(100% / 3)); !* 创建3行，每行150px高 *!*/
    grid-auto-rows: 1fr;
    gap: 15px; /* 网格间距 */
}

.span-two-rows {
    /*grid-row: 2 / span 2; !* 从第2行开始，跨2行 *!*/
    /*grid-column: 4; !* 位于第4列 *!*/
    grid-row: span 2; /* 关键：跨两行 */
}
</style>
