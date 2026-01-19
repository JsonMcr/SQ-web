<script>
export default {
  name: "chineseTibetanMedicine"
}
</script>

<script setup>
import ItemHeaderVue from "@/views/LargeScreen/components/header/itemHeader.vue";
import OverviewOfChineseAndTibetanMedicine
  from "./components/OverviewOfChineseAndTibetanMedicine.vue";

import {
  getOutputValueOfChineseAndTibetanMedicine,
  getOutputValueOfChineseAndTibetanPharmaceuticals,
  getHerdsmenPlantingAndHarvesting,
  getPerCapitaIncomeOfChineseAndTibetanMedicineHerdsmen,
  getMultiChannelSalesAnalysis,
  getAnalysisOfTownshipOutputValue_ChineseTibetanMedicine,
  getShiquCordycepsSinensisRelatedData, getDataRelatedToShiquFritillaria, getDataRelatedToRhubarbInShiquCounty
} from "@/api/LargeScreen/index.js";
import {
  leftItem2,
  leftItem3,
  rightItem1,
  rightItem2,
  rightItem3,
  bottomItem1
} from "@/assets/echartsOption/chineseTibetanMedicine.js";
import CustomEchartsVue from "@/components/echarts/customEcharts.vue";
import SpecialtyIntroduction
  from "@/views/LargeScreen/pages/specialtyAgriculturalProducts/components/SpecialtyIntroduction.vue";
import {useEaseInOutSine, useRefreshData} from "@/hook/DigitalAnimation/DigitalAnimation.js";
// import dongchongxiacao_img from "@/assets/images/largeScreen/SpecialtyIntroduction/image_3.png";
// import shiqubeimu_img from "@/assets/images/largeScreen/SpecialtyIntroduction/image_5.png";
// import shiqudahuang_img from "@/assets/images/largeScreen/SpecialtyIntroduction/image_1.png"

const leftItem2_reactive = reactive(leftItem2)
const leftItem3_reactive = reactive(leftItem3)
const rightItem1_reactive = reactive(rightItem1)
const rightItem2_reactive = reactive(rightItem2)
const rightItem3_reactive = reactive(rightItem3)
const bottomItem1_reactive = reactive(bottomItem1)

const shiquCordycepsSinensisRelatedData = reactive({
  // imgURL: dongchongxiacao_img,
  list: []
})

const dataRelatedToShiquFritillaria = reactive({
  // imgURL: shiqubeimu_img,
  list: []
})

const dataRelatedToRhubarbInShiquCounty = reactive({
  // imgURL: shiqudahuang_img,
  list: []
})

useRefreshData(() => {
  getOutputValueOfChineseAndTibetanMedicine().then(({
                                                      tcm_total_output_value,
                                                      statisticalYear,
                                                    }) => {
    leftItem2_reactive.xAxis.data = statisticalYear;
    leftItem2_reactive.series[0].data = tcm_total_output_value;
    leftItem2_reactive._count = leftItem2_reactive._count ? leftItem2_reactive._count + 1 : 1;
  })

  getOutputValueOfChineseAndTibetanPharmaceuticals().then((list) => {
    leftItem3_reactive.series[0].data = list;
    leftItem3_reactive._count = leftItem3_reactive._count ? leftItem3_reactive._count + 1 : 1;
  })

  getHerdsmenPlantingAndHarvesting().then(({statisticalYear, participation_count}) => {
    rightItem1_reactive.xAxis.data = statisticalYear;
    rightItem1_reactive.series[0].data = participation_count;
    rightItem1_reactive._count = rightItem1_reactive._count ? rightItem1_reactive._count + 1 : 1;
  })

  getPerCapitaIncomeOfChineseAndTibetanMedicineHerdsmen().then(({township_name, household_income}) => {
    rightItem2_reactive.xAxis.data = township_name;
    rightItem2_reactive.series[0].data = household_income;
    rightItem2_reactive._count = rightItem2_reactive._count ? rightItem2_reactive._count + 1 : 1;
  })

  getMultiChannelSalesAnalysis().then((list) => {
    rightItem3_reactive.series[0].data.forEach((obj, index) => {
      if (list[index]) {
        obj.value = list[index].value;
        obj.name = list[index].name;
        obj.show = true;
      } else {
        obj.show = false;
        rightItem3_reactive.series[0].data.splice(index, 1);
      }
    })
    rightItem3_reactive._count = rightItem3_reactive._count ? rightItem3_reactive._count + 1 : 1;
  })

  getAnalysisOfTownshipOutputValue_ChineseTibetanMedicine().then(({
                                                                    township_name,
                                                                    output_value,
                                                                  }) => {
    if (township_name.length >= 14) bottomItem1_reactive.xAxis.axisLabel.rotate = -15;
    bottomItem1_reactive.xAxis.data = township_name;
    bottomItem1_reactive.series[0].data = output_value;
  })

  getShiquCordycepsSinensisRelatedData().then((obj) => {
    shiquCordycepsSinensisRelatedData.imgURL = obj.picture_url;
    // shiquCordycepsSinensisRelatedData.imgURL = dongchongxiacao_img;
    shiquCordycepsSinensisRelatedData.product_name = obj.product_name;
    shiquCordycepsSinensisRelatedData.description = obj.description;
    shiquCordycepsSinensisRelatedData.year_on_year_output = obj.year_on_year_output;
    shiquCordycepsSinensisRelatedData.year_on_year_outputValue = obj.year_on_year_outputValue;
    shiquCordycepsSinensisRelatedData.list = reactive([]);

    const [source_1, outputValue_1] = useEaseInOutSine(0);
    const [source_2, outputValue_2] = useEaseInOutSine(0);
    source_1.value = Number(obj.annual_yield_ton);
    source_2.value = Number(obj.annual_output_value);

    shiquCordycepsSinensisRelatedData.list.push({
      txt: "年产量(吨)",
      value: outputValue_1,
      percentage: shiquCordycepsSinensisRelatedData.year_on_year_output
    }, {
      txt: "年产值(万元)",
      value: outputValue_2,
      percentage: shiquCordycepsSinensisRelatedData.year_on_year_outputValue
    });
  })

  getDataRelatedToShiquFritillaria().then((obj) => {
    dataRelatedToShiquFritillaria.imgURL = obj.picture_url;
    // dataRelatedToShiquFritillaria.imgURL = shiqubeimu_img;
    dataRelatedToShiquFritillaria.product_name = obj.product_name;
    dataRelatedToShiquFritillaria.description = obj.description;
    dataRelatedToShiquFritillaria.year_on_year_output = obj.year_on_year_output;
    dataRelatedToShiquFritillaria.year_on_year_outputValue = obj.year_on_year_outputValue;
    dataRelatedToShiquFritillaria.list = reactive([]);

    const [source_1, outputValue_1] = useEaseInOutSine(0);
    const [source_2, outputValue_2] = useEaseInOutSine(0);
    source_1.value = Number(obj.annual_yield_ton);
    source_2.value = Number(obj.annual_output_value);

    dataRelatedToShiquFritillaria.list.push({
      txt: "年产量(吨)",
      value: outputValue_1,
      percentage: dataRelatedToShiquFritillaria.year_on_year_output
    }, {
      txt: "年产值(万元)",
      value: outputValue_2,
      percentage: dataRelatedToShiquFritillaria.year_on_year_outputValue
    });
  })

  getDataRelatedToRhubarbInShiquCounty().then((obj) => {
    dataRelatedToRhubarbInShiquCounty.imgURL = obj.picture_url;
    // dataRelatedToRhubarbInShiquCounty.imgURL = shiqudahuang_img;
    dataRelatedToRhubarbInShiquCounty.product_name = obj.product_name;
    dataRelatedToRhubarbInShiquCounty.description = obj.description;
    dataRelatedToRhubarbInShiquCounty.year_on_year_output = obj.year_on_year_output;
    dataRelatedToRhubarbInShiquCounty.year_on_year_outputValue = obj.year_on_year_outputValue;
    dataRelatedToRhubarbInShiquCounty.list = reactive([]);

    const [source_1, outputValue_1] = useEaseInOutSine(0);
    const [source_2, outputValue_2] = useEaseInOutSine(0);
    source_1.value = Number(obj.annual_yield_ton);
    source_2.value = Number(obj.annual_output_value);

    dataRelatedToRhubarbInShiquCounty.list.push({
      txt: "年产量(吨)",
      value: outputValue_1,
      percentage: dataRelatedToRhubarbInShiquCounty.year_on_year_output
    }, {
      txt: "年产值(万元)",
      value: outputValue_2,
      percentage: dataRelatedToRhubarbInShiquCounty.year_on_year_outputValue
    });
  })
})
</script>

<template>
    <div class="chineseTibetanMedicine">
        <div class="contentBox">
            <div class="leftBox box">
                <div class="itemBox">
                    <ItemHeaderVue title="中藏药概览"></ItemHeaderVue>
                    <div class="content">
                        <OverviewOfChineseAndTibetanMedicine/>
                    </div>
                </div>
                <div class="itemBox">
                    <ItemHeaderVue title="历年产值分析" unit="（万元）"></ItemHeaderVue>
                    <div class="content">
                        <CustomEchartsVue :key="leftItem2_reactive._count" :the-option="leftItem2_reactive"/>
                    </div>
                </div>
                <div class="itemBox">
                    <ItemHeaderVue title="中藏药品类产值分析" unit="（万元）"></ItemHeaderVue>
                    <div class="content">
                        <CustomEchartsVue :key="leftItem3_reactive._count" :the-option="leftItem3_reactive"/>
                    </div>
                </div>
            </div>
            <div class="theMiddleBox">
                <div class="SpecialtyIntroductionBox">
                    <SpecialtyIntroduction
                            :imgURL="shiquCordycepsSinensisRelatedData.imgURL"
                            :product_name="shiquCordycepsSinensisRelatedData.product_name"
                            :description="shiquCordycepsSinensisRelatedData.description"
                            :product_emblem="[]"
                            :list="shiquCordycepsSinensisRelatedData.list"
                    />
                    <SpecialtyIntroduction
                            :imgURL="dataRelatedToShiquFritillaria.imgURL"
                            :product_name="dataRelatedToShiquFritillaria.product_name"
                            :description="dataRelatedToShiquFritillaria.description"
                            :product_emblem="[]"
                            :list="dataRelatedToShiquFritillaria.list"
                    />
                    <SpecialtyIntroduction
                            :imgURL="dataRelatedToRhubarbInShiquCounty.imgURL"
                            :product_name="dataRelatedToRhubarbInShiquCounty.product_name"
                            :description="dataRelatedToRhubarbInShiquCounty.description"
                            :product_emblem="[]"
                            :list="dataRelatedToRhubarbInShiquCounty.list"
                    />
                </div>
                <div class="echartsBox">
                    <div class="headerBox">
                        <ItemHeaderVue title="乡镇产值分析" unit="（万元）"></ItemHeaderVue>
                    </div>
                    <div class="content">
                        <CustomEchartsVue :the-option="bottomItem1_reactive"/>
                    </div>
                </div>
            </div>
            <div class="rightBox box">
                <div class="itemBox">
                    <ItemHeaderVue title="牧民种采趋势分析" unit="（人/次）"></ItemHeaderVue>
                    <div class="content">
                        <CustomEchartsVue :key="rightItem1_reactive._count" :the-option="rightItem1_reactive"/>
                    </div>
                </div>
                <div class="itemBox">
                    <ItemHeaderVue title="乡镇牧民种采户均收入" unit="（万元）"></ItemHeaderVue>
                    <div class="content">
                        <CustomEchartsVue :key="rightItem2_reactive._count" :the-option="rightItem2_reactive"/>
                    </div>
                </div>
                <div class="itemBox">
                    <ItemHeaderVue title="销售渠道分析" unit="（万元）"></ItemHeaderVue>
                    <div class="content">
                        <CustomEchartsVue :key="rightItem3_reactive._count" :the-option="rightItem3_reactive"/>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.chineseTibetanMedicine {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: #010D25;
  padding-top: 106px;

  > .contentBox {
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    justify-content: space-between;

    > .leftBox {
      width: 420px;
      height: 100%;
      padding: 0 0 20px 20px;
    }

    > .rightBox {
      width: 420px;
      height: 100%;
      padding: 0 20px 20px 0;
    }

    > .box {
      > .itemBox {
        width: 100%;
        height: calc(100% / 3);
        position: relative;

        > .content {
          position: relative;
          width: 100%;
          height: calc(100% - 40px);
        }

        > .flexBox {
          display: flex;

          > .leftBox {
            padding-left: 10px;
            //width: 122px;
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }

          > .rightBox {
            height: 100%;
            //width: calc(100% - 122px);
            flex: 1;
          }
        }
      }
    }

    > .theMiddleBox {
      padding: 55px 20px 0 20px;
      flex: 1;
      height: 100%;
      //display: flex;
      //flex-direction: column;
      //justify-content: flex-end;

      > .SpecialtyIntroductionBox {
        width: 100%;
        height: 60.4%;
        display: flex;
        justify-content: space-between;
      }

      > .echartsBox {
        width: 100%;
        height: calc(100% - 60.4%);
        padding: 14px 0 0 0;

        > .headerBox {
          width: 400px;
        }

        > .content {
          position: relative;
          width: 100%;
          height: calc(100% - 40px);
        }
      }
    }
  }
}
</style>
