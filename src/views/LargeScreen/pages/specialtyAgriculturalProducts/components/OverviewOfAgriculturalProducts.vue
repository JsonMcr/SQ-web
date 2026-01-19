<script>
export default {
  name: "OverviewOfAgriculturalProducts"
}
</script>

<script setup>

import img_url_1 from "@/assets/images/largeScreen/specialtyAgriculturalProducts/1.png";
import img_url_2 from "@/assets/images/largeScreen/specialtyAgriculturalProducts/2.png";
import img_url_3 from "@/assets/images/largeScreen/specialtyAgriculturalProducts/3.png";
import img_url_4 from "@/assets/images/largeScreen/specialtyAgriculturalProducts/4.png";
import {useEaseInOutSine, useRefreshData} from "@/hook/DigitalAnimation/DigitalAnimation.js";
import {formatNumber_int} from "@/utils/number.js";
import {getOverviewOfFeaturedGriculturalProducts} from "@/api/LargeScreen/index.js";

const list = reactive([
  {
    img: img_url_1,
    txt: "农特产品种类",
    number: 0
  },
  {
    img: img_url_2,
    txt: "人工种植面积(亩)",
    number: 0
  },
  {
    img: img_url_4,
    txt: "人工种植年产量(吨)",
    number: 0
  },
  {
    img: img_url_3,
    txt: "总产值(万元)",
    number: 0
  },
])

const keys = [
  'product_category_count',
  'artificial_planting_area_mu',
  'artificial_planting_yield_ton',
  'total_output_value',
]
useRefreshData(() => {
  getOverviewOfFeaturedGriculturalProducts().then((data) => {
    keys.forEach((key, index) => {
      const [source, outputValue] = useEaseInOutSine(0);
      source.value = data[key];
      list[index].number = outputValue;
    })
  })
})
</script>
<template>
    <div class="overviewOfAgriculturalProducts">
        <div class="itemBox" v-for="item in list">
            <img class="img" :src="item.img" :alt="item.txt">
            <div class="contentBox">
                <div class="txt" :class="[{txtTooLong:item.txt.length >=10}]">{{ item.txt }}</div>
                <div class="number">{{ formatNumber_int(item.number) || 0 }}</div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.overviewOfAgriculturalProducts {
  width: 100%;
  height: 100%;
  display: flex;
  flex-wrap: wrap;
  align-content: stretch;
  color: #FFFFFF;


  > .itemBox {
    width: 50%;
    display: flex;
    align-items: center;
    justify-content: center;

    > .img {
      height: 75px;
      width: auto;
    }

    > .contentBox {
      flex: 1;

      > .txt {
        font-family: Source Han Sans CN, Source Han Sans CN, serif;
        font-weight: 400;
        font-size: 16px;
        color: #FFFFFF;
        line-height: 24px;
        text-align: left;
        font-style: normal;
      }

      > .txtTooLong {
        font-size: 14px;
      }

      > .number {
        font-family: DIN, DIN, serif;
        font-weight: bold;
        font-size: 24px;
        color: #FFD930;
        line-height: 22px;
        text-align: center;
        font-style: normal;
      }
    }
  }
}
</style>
