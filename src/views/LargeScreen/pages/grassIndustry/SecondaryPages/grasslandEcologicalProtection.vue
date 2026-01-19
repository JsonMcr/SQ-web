<!--品种结构分析-->
<script>
export default {
  name: "grasslandEcologicalProtection"
}
</script>

<script setup>
import SecondaryPageHeader from "@/views/LargeScreen/components/header/SecondaryPageHeader.vue";
import CustomEchartsVue from "@/components/echarts/customEcharts.vue";

import {
  item_4_1,
  item_4_2,
  item_4_3,
  item_4_4,
  item_4_5,
  item_4_6,
  item_4_7,
  item_4_8,
  item_4_9,
} from "@/assets/echartsOption/SecondaryPage/grassIndustry.js";
</script>
<template>
    <div class="grasslandEcologicalProtection">
        <div class="row row_3boxes">
            <div class="_3boxes">
                <SecondaryPageHeader title="本年度草场承载量" unit="（公顷/头）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_4_1"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="退化草场治理年度任务" unit="（万亩）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_4_2"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="牧民生态补偿资金发放情况" unit="（万元）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_4_3"/>
                </div>
            </div>
        </div>
        <div class="row row_3boxes">
            <div class="_3boxes">
                <SecondaryPageHeader title="乡镇草场承载量" unit="（公顷/头）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_4_4"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="人工种植面积分布" unit="（万亩）"/>

                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_4_5"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="生态保护措施" unit="（万亩）"/>

                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_4_6"/>
                </div>
            </div>
        </div>
        <div class="row row_3boxes">
            <div class="_3boxes">
                <SecondaryPageHeader title="乡镇草畜平衡达标率"/>
                <div class="echartsBox">
                    <div class="balanceComplianceRate">
                        <div class="leftBox">
                            <span class="txt">已达标</span>
                            <span class="number">17个</span>
                        </div>
                        <div class="rightBox">
                            <span class="number">14个</span>
                            <span class="txt">已达标</span>
                        </div>
                    </div>
                    <CustomEchartsVue :the-option="item_4_7"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="优质牧草种植趋势" unit="（万亩）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_4_8"/>
                </div>
            </div>
            <div class="_3boxes">
                <SecondaryPageHeader title="鼠害治理成果Top5" unit="（万亩）"/>
                <div class="echartsBox">
                    <CustomEchartsVue :the-option="item_4_9"/>
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.grasslandEcologicalProtection {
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

        > .balanceComplianceRate {
          width: 100%;
          display: flex;
          justify-content: space-between;
          position: absolute;
          top: 24%;
          z-index: 1;
          padding: 0 50px 0 50px;

          > .leftBox {
            text-align: left;

            > .txt {
              font-family: Source Han Sans CN, Source Han Sans CN, serif;
              font-weight: bold;
              font-size: 18px;
              color: #FFFFFF;
              padding-right: 10px;
            }

            > .number {
              font-family: DIN, DIN Black, DIN Black, serif;
              font-weight: 400;
              font-size: 24px;
              color: #53B997;
            }
          }

          > .rightBox {
            text-align: right;


            > .txt {
              font-family: Source Han Sans CN, Source Han Sans CN, serif;
              font-weight: bold;
              font-size: 18px;
              color: #FFFFFF;
            }

            > .number {
              font-family: DIN, DIN Black, DIN Black, serif;
              font-weight: 400;
              font-size: 24px;
              color: #F8C541;
              padding-right: 10px;
            }
          }
        }

        position: relative;
        width: 100%;
        height: calc(100% - 24px);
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
