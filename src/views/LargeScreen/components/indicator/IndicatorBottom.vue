<script>
export default {
  name: "IndicatorBottom"
}
</script>

<script setup>

import {formatNumber_int} from "@/utils/number.js";
defineProps({
  outputValueData: {
    type: Object,
    default: () => ({})
  }
})

const list = reactive([
  {
    text: "牦牛存栏数量",
    number: 0,
    unit: "万头",
    key: "yak_stock"
  },
  {
    text: "牦牛出栏数量",
    number: 0,
    unit: "万头",
    key: "yak_slaughter"
  },

  {
    text: "绵羊存栏",
    number: 0,
    unit: "万头",
    key: "sheep_stock"
  },

  {
    text: "绵羊出栏",
    number: 0,
    unit: "万头",
    key: "sheep_slaughter"
  },

  {
    text: "牧草种植面积",
    number: 0,
    unit: "万亩",
    key: "pasture_area"
  },

  {
    text: "牧草产量",
    number: 0,
    unit: "万吨",
    key: "pasture_yield"
  },
])
</script>
<template>
    <div class="indicatorBottom">
        <div class="itemBox" v-for="obj in list">
            <div class="text">{{ obj.text }}</div>
            <div class="valueBox">
                <div class="number">{{ formatNumber_int(outputValueData[obj.key]) || obj.number }}</div>
                <div class="unit">{{ obj.unit }}</div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.indicatorBottom {
  height: 176px;
  width: 100%;
  position: absolute;
  bottom: 10px;
  left: 0;
  display: flex;
  justify-content: space-between;
  background-image: url("@/assets/images/largeScreen/indicator/bottomBack.png");
  background-size: 101% 104px;
  background-position: center bottom;
  background-repeat: no-repeat;

  > .itemBox {
    width: 156px;
    height: 129px;
    background-image: url("@/assets/images/largeScreen/indicator/bottomButton.png");
    background-size: 100% auto;
    background-repeat: no-repeat;
    cursor: pointer;

    > .text {
      font-family: Source Han Sans CN, Source Han Sans CN, serif;
      font-weight: 500;
      font-size: 16px;
      color: #FFFFFF;
      text-align: center;
      padding-top: 14px;
    }

    > .valueBox {
      display: flex;
      align-items: baseline;
      justify-content: center;
      padding-top: 12px;

      > .number {
        font-family: DIN, DIN, serif;
        font-weight: bold;
        font-size: 36px;
        color: #FFFFFF;
        text-shadow: 0 0 7px #0069FF;
        text-align: center;
        font-style: normal;
      }

      > .unit {
        font-family: Source Han Sans CN, serif;
        font-weight: bold;
        font-size: 14px;
        color: #FFFFFF;
        text-shadow: 0 0 7px #0069FF;
        text-align: center;
        font-style: normal;
      }
    }
  }
}
</style>
