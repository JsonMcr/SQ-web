<script>
export default {
  name: "IndicatorTop"
}
</script>

<script setup>
import img1 from "@/assets/images/largeScreen/indicator/1.png";
import img2 from "@/assets/images/largeScreen/indicator/2.png";
import img3 from "@/assets/images/largeScreen/indicator/3.png";
import img4 from "@/assets/images/largeScreen/indicator/4.png";
import img5 from "@/assets/images/largeScreen/indicator/5.png";
import img6 from "@/assets/images/largeScreen/indicator/6.png";
import {formatNumber_int} from "@/utils/number.js";


defineProps({
  outputValueData: {
    type: Object,
    default: () => ({})
  }
})

const list = reactive([
  {
    img: img1,
    // txt: "农牧年产值(万元)",
    txt: "全县总产值(万元)",
    value: 0,
    key: "total_output_value",
  },
  {
    img: img2,
    txt: "牧草年产值(万元)",
    value: 0,
    key: "pasture_output_value"
  },

  {
    img: img3,
    txt: "牦牛年产值(万元)",
    value: 0,
    key: "yak_output_value"
  },

  {
    img: img4,
    txt: "绵羊年产值(万元)",
    value: 0,
    key: "sheep_output_value"
  },

  {
    img: img5,
    txt: "农特产品年产值(万元)",
    value: 0,
    key: "specialty_output_value"
  },

  {
    img: img6,
    txt: "中藏药年产值(万元)",
    value: 0,
    key: "medicinal_output_value"
  }
])

</script>

<template>
    <div class="indicatorTop">
        <div class="itemBox" v-for="item in list">
            <img class="img" :src="item.img" alt="">
            <div class="valueBox">
                <div class="txt">{{ item.txt }}</div>
                <div class="value">
                    {{ formatNumber_int(outputValueData[item.key]) || item.value }}
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.indicatorTop {
  width: 100%;
  height: 60px;
  position: absolute;
  top: 38px;
  left: 0;
  display: flex;
  justify-content: space-between;

  > .itemBox {
    height: 100%;
    display: flex;
    align-items: center;
    margin: 0 2px 0 2px;

    .img {
      height: 60px;
      width: 60px;
      object-fit: contain;
    }

    .valueBox {
      > .txt {
        font-family: Source Han Sans CN, Source Han Sans CN, serif;
        //font-weight: bold;
        font-size: 14px;
        color: #FFFFFF;
        white-space: nowrap;
      }

      > .value {
        font-family: DIN, DIN, serif;
        //font-weight: bold;
        font-size: 30px;
        color: #FFD930;
        white-space: nowrap;
      }
    }
  }
}
</style>
