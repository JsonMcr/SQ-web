<script>
export default {
  name: "SpecialtyIntroduction"
}
</script>

<script setup>
// import img_url from "@/assets/images/largeScreen/SpecialtyIntroduction/image_1.png"
import typeImg1_url from "@/assets/images/largeScreen/SpecialtyIntroduction/1.png";
import typeImg2_url from "@/assets/images/largeScreen/SpecialtyIntroduction/2.png";
import typeImg3_url from "@/assets/images/largeScreen/SpecialtyIntroduction/3.png";
import typeImg4_url from "@/assets/images/largeScreen/SpecialtyIntroduction/4.png";
import {formatNumber_flot1} from "@/utils/number.js";

const props = defineProps({
  imgURL: {
    type: String,
    default: null,
  },
  product_name: {
    type: String,
    default: "标题"
  },
  description: {
    type: String,
    default: "详情"
  },
  list: {
    type: Array,
    default: () => ([
      {
        txt: "年产量(吨)",
        value: 9.5,
        percentage: 20
      },
      {
        txt: "年产值(万元)",
        value: 9000,
        percentage: 20
      }
    ])
  },
  product_emblem: {
    type: Array,
    default: () => (['有机产品'])
  }
})

const imgList = [
  {
    url: typeImg1_url,
    txt: "野生采摘"
  },
  {
    url: typeImg2_url,
    txt: "有机产品"
  },

  {
    url: typeImg3_url,
    txt: "国家地理标志产品"
  },

  {
    url: typeImg4_url,
    txt: "种采结合"
  },
]
const getRiseOrDeclineFn = (n) => {
  if (n > 0) {
    return 'rise'
  }

  if (n < 0) {
    return 'decline'
  }
}

// 获取图片
const logoImgFn = (name) => {
  const _name = String(name).trim();
  const result = imgList.find((obj) => {
    return obj.txt === _name;
  })
  if (result) return result.url;
}
</script>
<template>
    <div class="specialtyIntroduction">
        <div class="imgBox">
            <img :src="imgURL" v-if="imgURL" alt="imgURL">
        </div>
        <div class="titleBox">
            <div class="productName">{{ product_name }}</div>
            <div class="typeLogo">
                <el-tooltip
                        v-for="logName in product_emblem"
                        class="box-item"
                        effect="dark"
                        :content="logName"
                        placement="top"
                >
                    <img :src="logoImgFn(logName)" :alt="logName">
                </el-tooltip>
            </div>
        </div>
        <div class="descriptionBox thin-scrollbar">{{ description }}</div>
        <div class="itemBox">
            <div class="itemRow" v-for="item in list">
                <div class="corner c1"></div>
                <div class="corner c2"></div>
                <div class="leftBox">
                    <span class="typeTxt">{{ item.txt }}</span>
                    <span class="value">{{ formatNumber_flot1(item.value) || 0 }}</span>
                </div>
                <div class="rightBox">
                    <span class="percentageTxt">同比</span>
                    <span class="percentage" :class="[getRiseOrDeclineFn(item.percentage)]">{{
                        item.percentage
                        }}%</span>
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.specialtyIntroduction {
  padding: 10px;
  width: 340px;
  height: 100%;
  background: linear-gradient(180deg, rgba(35, 98, 237, 0.5) 0%, rgba(35, 98, 237, 0) 30%, rgba(35, 98, 237, 0) 70%, rgba(35, 98, 237, 0.5) 100%);
  display: flex;
  flex-direction: column;

  > .imgBox {
    width: 100%;
    height: 182px;
    text-align: center;

    > img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  > .titleBox {
    height: 40px;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;

    > .productName {
      font-weight: bold;
      font-size: 16px;
      color: #FFFFFF;
    }

    > .typeLogo {
      height: 30px;

      > img {
        width: 30px;
        height: 30px;
        margin-left: 4px;
      }
    }
  }

  > .descriptionBox {
    //height: 295px;
    flex: 1;
    width: 100%;
    overflow-y: auto;
    font-family: Source Han Sans CN, Source Han Sans CN, serif;
    font-weight: normal;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.85);
    text-indent: 2em;
    line-height: 20px;
  }

  > .itemBox {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;

    > .itemRow {
      width: 100%;
      height: 36px;
      background: rgba(11, 217, 233, 0.1);
      position: relative;
      display: flex;
      color: #FFFFFF;
      padding: 0 20px 0 20px;
      align-items: center;
      justify-content: space-between;

      > .corner {
        position: absolute;
        border: 1px solid #0BD9E9;
        padding: 2px;
      }

      > .corner.c1 {
        left: 0;
        top: 0;
        border-bottom: transparent;
        border-right: transparent;
      }

      > .corner.c2 {
        right: 0;
        bottom: 0;
        border-top: transparent;
        border-left: transparent;
      }

      > .leftBox {
        width: 55%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-right: 10px;

        > .typeTxt {
          font-family: Source Han Sans CN, Source Han Sans CN, serif;
          font-weight: 400;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.85);
        }

        > .value {
          font-family: DIN Black, DIN, serif;
          font-weight: bold;
          font-size: 20px;
          color: #FFFFFF;
        }
      }

      > .rightBox {
        width: 45%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-left: 20px;

        > .percentageTxt {
          font-family: Source Han Sans CN, Source Han Sans CN, serif;
          font-weight: 400;
          font-size: 14px;
          color: #FFFFFF;
        }

        > .percentage {
          font-family: DIN Black, DIN, serif;
          font-weight: bold;
          font-size: 20px;
          color: #FFFFFF;
        }

        > .percentage.rise {
          padding-right: 10px;
          background-image: url("@/assets/images/largeScreen/rise.png");
          background-size: 20px auto;
          background-repeat: no-repeat;
          background-position: right -6px center;
        }

        > .percentage.decline {
          padding-right: 10px;
          background-image: url("@/assets/images/largeScreen/decline.png");
          background-size: 20px auto;
          background-repeat: no-repeat;
          background-position: right -6px center;
        }
      }
    }

    > .itemRow:not(:last-of-type) {
      margin: 10px 0 10px 0;
    }

  }
}
</style>
