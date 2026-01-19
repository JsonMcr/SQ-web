<script>
export default {
  name: "InsectPestSituation"
}
</script>

<script setup>
import SecondaryPageHeader from "@/views/LargeScreen/components/header/SecondaryPageHeader.vue";
import CustomCorner from "@/views/LargeScreen/components/video/customCorner.vue";

defineProps({
  title: {
    default: "xxx小型气象站"
  },
  insect_image_url: {
    type: String,
    default: ""
  },
  insect_list: {
    type: Array,
    default: () => ([])
  },
  sum: {
    type: Number,
    default: 0
  },
  equipment_onofflinetype: {
    type: String,
    default: ""
  }
})

</script>
<template>
    <div class="smallWeatherStation">
        <SecondaryPageHeader :title="title"/>
        <div class="wrapBox1" v-if="insect_image_url">
            <CustomCorner>
                <div class="header">
                    <div class="leftBox">
                        <div :class="[equipment_onofflinetype === '在线设备' ? 'greenMark' :'greyMark']">
                            <div class="inner"></div>
                        </div>
                        <div class="title">实时上报虫情总数</div>
                    </div>

                    <div class="sum">
                        {{ sum }}
                    </div>
                </div>
            </CustomCorner>
            <div class="listBox">
                <CustomCorner :class-list="['imgBox']">
                    <img class="img" :src="insect_image_url" alt="">
                </CustomCorner>
                <div class="itemBox">
                    <CustomCorner v-for="item in insect_list">
                        <div class="itemRow">
                            <div class="txt">{{ item.insect_name }}</div>
                            <div class="count">{{ item.insect_count }}</div>
                        </div>
                    </CustomCorner>
                </div>
            </div>
        </div>

        <div class="wrapBox2" v-else>
            <div class="listBox">
                <CustomCorner>
                    <div class="header">
                        <div class="leftBox">
                            <div class="greenMark">
                                <div class="inner"></div>
                            </div>
                            <div class="title">实时上报虫情总数</div>
                        </div>

                        <div class="sum">
                            {{ sum }}
                        </div>
                    </div>
                </CustomCorner>
                <div class="itemBox">
                    <CustomCorner v-for="item in insect_list">
                        <div class="itemRow">
                            <div class="txt">{{ item.insect_name }}</div>
                            <div class="count">{{ item.insect_count }}</div>
                        </div>
                    </CustomCorner>
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.smallWeatherStation {
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, rgba(37, 103, 251, 0) 0%, rgba(37, 103, 251, 0.2) 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 10px;

  > .wrapBox1 {
    width: 100%;
    height: calc(100% - 24px);
    padding-top: 10px;

    .header {
      width: 100%;
      height: 42px;
      background: linear-gradient(90deg, rgba(35, 98, 237, 0) 0%, rgba(35, 98, 237, 0.2) 100%);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-left: 10px;
      padding-right: 14px;

      > .leftBox {
        display: flex;
        align-items: center;

        > .greenMark {
          width: 13px;
          height: 13px;
          background: rgba(10, 183, 14, 0.2);
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-right: 2px;

          > .inner {
            width: 8px;
            height: 8px;
            background: #0AB70E;
            border-radius: 50%;
          }
        }

        > .greyMark {
          width: 13px;
          height: 13px;
          background: rgba(153, 153, 153, 0.2);
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-right: 2px;

          > .inner {
            width: 8px;
            height: 8px;
            background: #999999;
            border-radius: 50%;
          }
        }

        > .title {
          font-family: Source Han Sans CN, serif;
          font-weight: 400;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.8);
        }
      }

      > .sum {
        font-family: DIN, serif;
        font-weight: bold;
        font-size: 24px;
        color: #13E6F6;
      }
    }

    > .listBox {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      height: calc(100% - 42px);
      padding-top: 8px;

      > .imgBox {
        width: calc(100% - 150px - 6px);
        height: 100%;

        .img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      > .itemBox {
        width: 150px;
        height: 100%;
        overflow-y: auto;

        .itemRow {
          width: 100%;
          height: 26px;
          background: linear-gradient(90deg, rgba(35, 98, 237, 0) 0%, rgba(35, 98, 237, 0.2) 100%);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 14px 0 14px;
          margin-bottom: 8px;

          > .txt {
            font-family: Source Han Sans CN, serif;
            font-weight: 400;
            font-size: 14px;
            color: rgba(255, 255, 255, 0.8);
          }

          > .count {
            font-family: Source Han Sans CN, serif;
            font-weight: 400;
            font-size: 14px;
            color: rgba(255, 255, 255, 0.8);
          }
        }
      }
    }
  }

  > .wrapBox2 {
    width: 100%;
    height: calc(100% - 24px);
    padding-top: 10px;

    > .listBox {
      width: 100%;
      height: 100%;

      .header {
        width: 100%;
        height: 42px;
        background: linear-gradient(90deg, rgba(35, 98, 237, 0) 0%, rgba(35, 98, 237, 0.2) 100%);
        display: flex;
        align-items: center;
        justify-content: space-between;

        padding-left: 10px;
        padding-right: 14px;

        > .leftBox {
          display: flex;
          align-items: center;

          > .greenMark {
            width: 13px;
            height: 13px;
            background: rgba(10, 183, 14, 0.2);
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            margin-right: 2px;

            > .inner {
              width: 8px;
              height: 8px;
              background: #0AB70E;
              border-radius: 50%;
            }
          }

          > .title {
            font-family: Source Han Sans CN, serif;
            font-weight: 400;
            font-size: 14px;
            color: rgba(255, 255, 255, 0.8);
          }
        }

        > .sum {
          font-family: DIN, serif;
          font-weight: bold;
          font-size: 24px;
          color: #13E6F6;
        }
      }

      > .itemBox {
        width: 100%;
        height: calc(100% - 42px);
        overflow-y: auto;

        .itemRow {
          width: 100%;
          height: 26px;
          background: linear-gradient(90deg, rgba(35, 98, 237, 0) 0%, rgba(35, 98, 237, 0.2) 100%);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 14px 0 14px;
          margin-top: 8px;

          > .txt {
            font-family: Source Han Sans CN, serif;
            font-weight: 400;
            font-size: 14px;
            color: rgba(255, 255, 255, 0.8);
          }

          > .count {
            font-family: Source Han Sans CN, serif;
            font-weight: 400;
            font-size: 14px;
            color: rgba(255, 255, 255, 0.8);
          }
        }
      }
    }
  }
}
</style>
