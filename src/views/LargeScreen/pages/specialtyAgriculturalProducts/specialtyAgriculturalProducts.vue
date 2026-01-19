<script>
export default {
  name: "specialtyAgriculturalProducts"
}
</script>
<script setup>
import ItemHeaderVue from "@/views/LargeScreen/components/header/itemHeader.vue";
import OverviewOfAgriculturalProducts
  from "@/views/LargeScreen/pages/specialtyAgriculturalProducts/components/OverviewOfAgriculturalProducts.vue";
import CustomEchartsVue from "@/components/echarts/customEcharts.vue";
import SpecialtyIntroduction
  from "@/views/LargeScreen/pages/specialtyAgriculturalProducts/components/SpecialtyIntroduction.vue";
import CategoryOutputValue
  from "@/views/LargeScreen/pages/specialtyAgriculturalProducts/components/CategoryOutputValue.vue";
import {
  getAnalysisOfAnnualOutputValue,
  getAnalysisOfTownshipOutputValue,
  getAverageIncomePerHousehold,
  getCategoryOutputValueAnalysis,
  getGinsengFruitData,
  getPlantingAndHarvesting,
  getSalesChannelAnalysis,
  getWhiteFungusRelatedData,
  getWolfberryData,
} from "@/api/LargeScreen/index.js";
import {
  leftItem2,
  leftItem3,
  rightItem1,
  rightItem2,
  rightItem3,
  bottomItem1
} from "@/assets/echartsOption/specialtyAgriculturalProducts.js";
import baijun from "@/assets/images/largeScreen/specialtyAgriculturalProducts/baijun.png";
import renshenguo from "@/assets/images/largeScreen/specialtyAgriculturalProducts/renshenguo.png";
import gouqi from "@/assets/images/largeScreen/specialtyAgriculturalProducts/gouqi.png";
import {useEaseInOutSine, useRefreshData} from "@/hook/DigitalAnimation/DigitalAnimation.js";

// import baijun_img from "@/assets/images/largeScreen/SpecialtyIntroduction/image_4.png"
// import renshenguo_img from "@/assets/images/largeScreen/SpecialtyIntroduction/image_6.png"
// import dengshigouqi_img from "@/assets/images/largeScreen/SpecialtyIntroduction/image_2.png"

const leftItem2_reactive = reactive(leftItem2)
const leftItem3_reactive = reactive(leftItem3)
const rightItem1_reactive = reactive(rightItem1)
const rightItem2_reactive = reactive(rightItem2)
const rightItem3_reactive = reactive(rightItem3)
const bottomItem1_reactive = reactive(bottomItem1)

const categoryOutputValueAnalysis = reactive([
  {
    img: baijun,
    name: "白菌",
    value: 0,
    color:"#376DF7",
  },
  {
    img: renshenguo,
    name: "人参果",
    value: 0,
    color:"#53B997",
  },
  {
    img: gouqi,
    name: "邓柯枸杞",
    value: 0,
    color:"#6750AA",
  },
]);

const whiteFungusRelatedData = reactive({
  // imgURL: baijun_img,
  list: []
});

const ginsengFruitData = reactive({
  // imgURL: renshenguo_img,
  list: []
})

const wolfberryData = reactive({
  // imgURL: dengshigouqi_img,
  list: []
})


useRefreshData(() => {
  getAnalysisOfAnnualOutputValue().then(({
                                           statisticalYear,
                                           total_specialty_output_value
                                         }) => {
    leftItem2_reactive.xAxis.data = statisticalYear;
    leftItem2_reactive.series[0].data = total_specialty_output_value;
    leftItem2_reactive._count = leftItem2_reactive._count ? leftItem2_reactive._count + 1 : 1;
  })

  getCategoryOutputValueAnalysis().then(list => {
    leftItem3_reactive.series[0].data = list;

    categoryOutputValueAnalysis.forEach((obj, index) => {
      const [source, outputValue] = useEaseInOutSine(0);
      source.value = list[index].value;
      obj.value = outputValue;
    })

    leftItem3_reactive._count = leftItem3_reactive._count ? leftItem3_reactive._count + 1 : 1;
  })

  getPlantingAndHarvesting().then(({
                                     statisticalYear,
                                     participants_count,
                                   }) => {
    rightItem1_reactive.xAxis.data = statisticalYear;
    rightItem1_reactive.series[0].data = participants_count;
    rightItem1_reactive._count = rightItem1_reactive._count ? rightItem1_reactive._count + 1 : 1;
  })

  getAverageIncomePerHousehold().then(({
                                         township_name,
                                         avg_income,
                                       }) => {
    rightItem2_reactive.xAxis.data = township_name;
    rightItem2_reactive.series[0].data = avg_income;
    rightItem2_reactive._count = rightItem2_reactive._count ? rightItem2_reactive._count + 1 : 1;
  })

  getSalesChannelAnalysis().then((list) => {
    rightItem3_reactive.series[0].data.forEach((obj, index) => {
      if (list[index]) {
        obj.value = list[index].value;
        obj.name = list[index].name;
        obj.show = true;
      } else {
        obj.show = false;
      }
    })
    rightItem3_reactive._count = rightItem3_reactive._count ? rightItem3_reactive._count + 1 : 1;
  })

  getAnalysisOfTownshipOutputValue().then(({
                                             township_name,
                                             output_value,
                                           }) => {
    if (township_name.length >= 14) {
      // bottomItem1_reactive.xAxis.axisLabel.rotate = -15
      bottomItem1_reactive.xAxis.axisLabel.rotate = 0;
      bottomItem1_reactive.xAxis.axisLabel.formatter = function(value) {
        return value.split('').join('\n');
      };
    };
    bottomItem1_reactive.xAxis.data = township_name;
    bottomItem1_reactive.series[0].data = output_value;

    bottomItem1_reactive._count = bottomItem1_reactive._count ? bottomItem1_reactive._count + 1 : 1;
  })

  getWhiteFungusRelatedData().then((obj) => {
    whiteFungusRelatedData.imgURL = obj.picture_path;
    // whiteFungusRelatedData.imgURL = baijun_img;
    whiteFungusRelatedData.product_name = obj.product_name;
    whiteFungusRelatedData.description = obj.description;
    whiteFungusRelatedData.year_on_year_output = obj.year_on_year_output;
    whiteFungusRelatedData.year_on_year_outputValue = obj.year_on_year_outputValue;
    whiteFungusRelatedData.product_emblem = obj.product_emblem;
    whiteFungusRelatedData.list = reactive([]);

    const [source_1, outputValue_1] = useEaseInOutSine(0);
    const [source_2, outputValue_2] = useEaseInOutSine(0);
    source_1.value = Number(obj.annual_yield_ton);
    source_2.value = Number(obj.annual_output_value);
    whiteFungusRelatedData.list.push({
      txt: "年产量(吨)",
      value: outputValue_1,
      percentage: whiteFungusRelatedData.year_on_year_output
    }, {
      txt: "年产值(万元)",
      value: outputValue_2,
      percentage: whiteFungusRelatedData.year_on_year_outputValue
    });
  })

  getGinsengFruitData().then((obj) => {
    ginsengFruitData.imgURL = obj.picture_path;
    // ginsengFruitData.imgURL = renshenguo_img;
    ginsengFruitData.product_name = obj.product_name;
    ginsengFruitData.description = obj.description;
    ginsengFruitData.year_on_year_output = obj.year_on_year_output;
    ginsengFruitData.year_on_year_outputValue = obj.year_on_year_outputValue;
    ginsengFruitData.product_emblem = obj.product_emblem;
    ginsengFruitData.list = reactive([]);

    const [source_1, outputValue_1] = useEaseInOutSine(0);
    const [source_2, outputValue_2] = useEaseInOutSine(0);
    source_1.value = Number(obj.annual_yield_ton);
    source_2.value = Number(obj.annual_output_value);

    ginsengFruitData.list.push({
      txt: "年产量(吨)",
      value: outputValue_1,
      percentage: ginsengFruitData.year_on_year_output
    }, {
      txt: "年产值(万元)",
      value: outputValue_2,
      percentage: ginsengFruitData.year_on_year_outputValue
    });
  })

  getWolfberryData().then((obj) => {
    wolfberryData.imgURL = obj.picture_path;
    // wolfberryData.imgURL = dengshigouqi_img;
    wolfberryData.product_name = obj.product_name;
    wolfberryData.description = obj.description;
    wolfberryData.year_on_year_output = obj.year_on_year_output;
    wolfberryData.year_on_year_outputValue = obj.year_on_year_outputValue;
    wolfberryData.product_emblem = obj.product_emblem;
    wolfberryData.list = reactive([]);

    const [source_1, outputValue_1] = useEaseInOutSine(0);
    const [source_2, outputValue_2] = useEaseInOutSine(0);
    source_1.value = Number(obj.annual_yield_ton);
    source_2.value = Number(obj.annual_output_value);

    wolfberryData.list.push({
      txt: "年产量(吨)",
      value: outputValue_1,
      percentage: wolfberryData.year_on_year_output
    }, {
      txt: "年产值(万元)",
      value: outputValue_2,
      percentage: wolfberryData.year_on_year_outputValue
    });
  })
})
</script>

<template>
    <div class="fullScreenCoverage">
        <div class="contentBox">
            <div class="leftBox box">
                <div class="itemBox">
                    <ItemHeaderVue title="特色农产品概览"></ItemHeaderVue>
                    <div class="content">
                        <OverviewOfAgriculturalProducts/>
                    </div>
                </div>
                <div class="itemBox">
                    <ItemHeaderVue title="历年产值分析" unit="（万元）"></ItemHeaderVue>
                    <div class="content">
                        <CustomEchartsVue :key="leftItem2_reactive._count" :the-option="leftItem2_reactive"/>
                    </div>
                </div>
                <div class="itemBox">
                    <ItemHeaderVue title="品类产值分析" unit="（万元）"></ItemHeaderVue>
                    <div class="content flexBox">
                        <div class="leftBox">
                            <CategoryOutputValue
                                    v-for="obj in categoryOutputValueAnalysis.sort((a,b)=>(b.value - a.value))"
                                    :img="obj.img"
                                    :name="obj.name"
                                    :value="obj.value"
                                    :color="obj.color"
                                    />
                        </div>
                        <div class="rightBox">
                            <CustomEchartsVue :key="leftItem3_reactive._count" :the-option="leftItem3_reactive"/>
                        </div>
                    </div>
                </div>
            </div>
            <div class="theMiddleBox">
                <div class="SpecialtyIntroductionBox">
                    <SpecialtyIntroduction
                            :imgURL="whiteFungusRelatedData.imgURL"
                            :product_name="whiteFungusRelatedData.product_name"
                            :description="whiteFungusRelatedData.description"
                            :product_emblem="whiteFungusRelatedData.product_emblem"
                            :list="whiteFungusRelatedData.list"
                    />
                    <SpecialtyIntroduction
                            :imgURL="ginsengFruitData.imgURL"
                            :product_name="ginsengFruitData.product_name"
                            :description="ginsengFruitData.description"
                            :product_emblem="ginsengFruitData.product_emblem"
                            :list="ginsengFruitData.list"
                    />
                    <SpecialtyIntroduction
                            :imgURL="wolfberryData.imgURL"
                            :product_name="wolfberryData.product_name"
                            :description="wolfberryData.description"
                            :product_emblem="wolfberryData.product_emblem"
                            :list="wolfberryData.list"
                    />
                </div>
                <div class="echartsBox">
                    <div class="headerBox">
                        <ItemHeaderVue title="乡镇产值分析" unit="（万元）"></ItemHeaderVue>
                    </div>
                    <div class="content">
                        <CustomEchartsVue :key="bottomItem1_reactive._count" :the-option="bottomItem1_reactive"/>
                    </div>
                </div>
            </div>
            <div class="rightBox box">
                <div class="itemBox">
                    <ItemHeaderVue title="种采参与人数分析" unit="（人/次）"></ItemHeaderVue>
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
.fullScreenCoverage {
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
            width: 122px;
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }

          > .rightBox {
            height: 100%;
            width: calc(100% - 122px);
            //flex: 1;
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
      //  overflow-y: auto;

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

