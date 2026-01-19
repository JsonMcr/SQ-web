<script>
export default {
  name: "OverviewOfSheepInTheCounty"
}
</script>

<script setup>
import {geTentireCountySheepOverview} from "@/api/LargeScreen/index.js"
import img_url_1 from "@/assets/images/largeScreen/overviewOfSheepInTheCounty/1.png"
import img_url_2 from "@/assets/images/largeScreen/overviewOfSheepInTheCounty/2.png"
import img_url_3 from "@/assets/images/largeScreen/overviewOfSheepInTheCounty/3.png"
import img_url_4 from "@/assets/images/largeScreen/overviewOfSheepInTheCounty/4.png"
import {useEaseInOutSine,useRefreshData} from "@/hook/DigitalAnimation/DigitalAnimation.js";
import {formatNumber_flot1} from "@/utils/number.js";


const list = reactive([
  {
    img: img_url_1,
    txt: "母羊存栏(万头)",
    number: 0
  },
  {
    img: img_url_2,
    txt: "仔羊存栏(万头)",
    number: 0
  },
  {
    img: img_url_3,
    txt: "肉羊存栏(万头)",
    number: 0
  },
  {
    img: img_url_4,
    txt: "养殖企业(户)",
    number: 0
  },
])

const keys = [
  'ewe_stock',
  'lamb_stock',
  'meat_sheep_stock',
  'farming_enterprise_count',
]
useRefreshData(() => {
  geTentireCountySheepOverview().then(data => {
    keys.forEach((key, index) => {
      const [source, outputValue] = useEaseInOutSine(0);
      source.value = data[key];
      list[index].number = outputValue;
    })
  })
})
</script>
<template>
    <div class="overviewOfSheepInTheCounty">
        <div class="itemBox" v-for="item in list">
            <img class="img" :src="item.img" :alt="item.txt">
            <div class="contentBox">
                <div class="txt">{{ item.txt }}</div>
                <div class="number">{{ formatNumber_flot1(item.number) || 0 }}</div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.overviewOfSheepInTheCounty {
  width: 100%;
  height: 100%;
  display: flex;
  align-content: space-around;
  flex-wrap: wrap;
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
      > .txt {
        font-family: Source Han Sans CN, Source Han Sans CN, serif;
        font-weight: 400;
        font-size: 16px;
        color: #FFFFFF;
        line-height: 24px;
        text-align: left;
        font-style: normal;
      }

      > .number {
        font-family: DIN, DIN, serif;
        font-weight: bold;
        font-size: 24px;
        color: #0BD9E9;
        line-height: 22px;
        text-align: center;
        font-style: normal;
      }
    }
  }
}
</style>
