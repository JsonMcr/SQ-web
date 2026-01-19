<script>
export default {
  name: "CategoryOutputValue"
}
</script>

<script setup>
import {formatNumber_flot1} from "@/utils/number.js";


defineProps({
  img: {
    type: String,
    required: true
  },
  name: {
    type: String,
    default: "xxx"
  },
  value: {
    type: Number,
    default: 0
  },
  color:{
    type:String,
    default:"#38C4FF"
  }
})
</script>

<template>
    <div class="categoryOutputValue">
        <div class="leftBox">
            <div class="img">
                <img :src="img" alt="">
            </div>
            <div class="name" :style="{color}">
                {{ name }}
            </div>
        </div>
        <div class="rightBox">
            {{ formatNumber_flot1(value) || 0}}
        </div>
    </div>
</template>


<style lang="less" scoped>
.categoryOutputValue {
  display: flex;
  justify-content: space-between;
  align-items: center;

  > .leftBox {
    padding-right: 6px;

    > .img {
      width: 50px;
      height: 50px;

      > img {
        width: 100%;
        height: 100%;
      }
    }

    > .name {
      font-family: Source Han Sans CN, Source Han Sans CN, serif;
      font-weight: 500;
      font-size: 14px;
      color: #38C4FF;
      text-align: center;
      white-space: nowrap;
    }
  }

  > .rightBox {
    font-family: DIN, DIN Black, serif;
    font-weight: 400;
    font-size: 20px;
    color: #FFFFFF;
    text-align: left;
  }
}
</style>
