<script>
export default {
  name: "SmartLoT"
}
</script>

<script setup>
import device_sum_img from "@/assets/images/largeScreen/indicator/设备总数.png";
import device_online_img from "@/assets/images/largeScreen/indicator/在线设备.png";
import device_offline_img from "@/assets/images/largeScreen/indicator/离线设备.png";
import arrow from "@/assets/images/largeScreen/indicator/arrow.png";
import CustomVideo from "@/views/LargeScreen/components/video/customVideo.vue";
import HlsVideoContainer from "@/components/HlsVideoContainer.vue";
import {getgetDERONGMASmartIoTVideo} from "@/api/LargeScreen/index.js";
import Teleport_magnify from "@/components/Teleport_magnify.vue";

const deviceList = reactive(
  [
    {
      img: device_sum_img,
      name: "设备总数",
      number: 0
    },
    {
      img: device_online_img,
      name: "在线设备",
      number: 0
    },
    {
      img: device_offline_img,
      name: "离线设备",
      number: 0
    },
  ])

const cameraList = ref([]);
const cameraListIndex = ref(0);
onMounted(() => {
  getgetDERONGMASmartIoTVideo().then((list) => {
    deviceList[0].number = list.length;
    // 202511180107 是在线设备，202511180108 是离线设备
    list.forEach(obj => {
      if (obj.equipment_onofflinetype_foreignkey_id === 202511180107) {
        deviceList[1].number++;
      } else if (obj.equipment_onofflinetype_foreignkey_id === 202511180108) {
        deviceList[2].number++;
      }
    })
    cameraList.value = list;
  })
})

const changeCameraListIndexFn = (index) => {
  const i = cameraListIndex.value + index;
  if (i < 0) {
    cameraListIndex.value = cameraList.value.length - 1;
    return;
  }
  if (i >= cameraList.value.length) {
    cameraListIndex.value = 0
    return;
  }
  cameraListIndex.value = i;
}

const toLargeScreen = ref(false);

const toLargeScreenFn = (react) => {
  if (toLargeScreen.value) return; // 应方法则不需要再次方法
  toLargeScreen.value = true;
  reactObj.innerPositionTop = react.top;
  reactObj.innerPositionLeft = react.left;
  reactObj.innerWidth = react.width;
  reactObj.innerHeight = react.height;
  reactObj.innerPosition_take_effect = true;

  const timer = setTimeout(() => {
    clearTimeout(timer);
    reactObj.innerPosition_take_effect = false; // 600ms 之后取消句柄的样式，是的组件内的放大定位生效。
    const t2 = setTimeout(() => {
      reactObj.closeButton = true;
      clearTimeout(t2);
    }, 600)
  }, 600)
}

const reactObj = reactive({
  innerPositionTop: 0,
  innerPositionLeft: 0,
  innerWidth: 0,
  innerHeight: 0,
  innerPosition_take_effect: false,
  closeButton: false
})

const close_toLargeScreenFn = () => { // 关闭放大
  reactObj.innerPosition_take_effect = true;
  reactObj.closeButton = false;
  const timer = setTimeout(() => {
    toLargeScreen.value = false;
    reactObj.innerPosition_take_effect = false;
    clearTimeout(timer);
  }, 600)

}
</script>
<template>
    <div class="SmartLoT">
        <div class="rowBox">
            <div class="itemBox" v-for="deviceItem in deviceList">
                <img :src="deviceItem.img" alt="">
                <div class="messageBox">
                    <div class="name">{{ deviceItem.name }}</div>
                    <div class="number">{{ deviceItem.number }}</div>
                </div>
            </div>
        </div>
        <div class="carouselBox">
            <div class="left point" @click="changeCameraListIndexFn(-1)">
                <img :src="arrow" alt="">
            </div>
            <div class="videoBox">
                <Teleport_magnify
                        :to-large-screen="toLargeScreen"
                        @close="close_toLargeScreenFn"
                        :inner-position_take_effect="reactObj.innerPosition_take_effect"
                        :inner-height="reactObj.innerHeight"
                        :inner-width="reactObj.innerWidth"
                        :inner-position-left="reactObj.innerPositionLeft"
                        :inner-position-top="reactObj.innerPositionTop"
                >
                    <CustomVideo
                            :close-button="reactObj.closeButton"
                            @close="close_toLargeScreenFn"
                            :is-show-camera-name="!toLargeScreen"
                            :camera_name="String(cameraList?.[cameraListIndex]?.camera_name) "
                    >
                        <HlsVideoContainer v-if="cameraList.length" @dblClick="toLargeScreenFn"
                                           :src="cameraList[cameraListIndex].camera_url" :controls="toLargeScreen"/>
                    </CustomVideo>
                </Teleport_magnify>
            </div>
            <div class="right point" @click="changeCameraListIndexFn(1)">
                <img :src="arrow" alt="">
            </div>
        </div>
    </div>
</template>


<style scoped>
.SmartLoT {
    width: 100%;
    height: 100%;

    > .rowBox {
        padding-top: 10px;
        width: 100%;
        height: 60px;
        display: flex;
        align-content: center;
        justify-content: space-between;

        > .itemBox {
            display: flex;
            align-items: center;
            justify-content: flex-start;

            > .messageBox {
                display: flex;
                flex-direction: column;
                justify-content: center;
                padding-left: 5px;

                > .name {
                    font-family: Source Han Sans CN, Source Han Sans CN, serif;
                    font-weight: 400;
                    font-size: 14px;
                    color: #EBF8FF;
                }

                > .number {
                    font-family: DIN, DIN Black, DIN Black, serif;
                    font-weight: 400;
                    font-size: 24px;
                    color: #13E6F6;
                }
            }
        }

        > .itemBox:nth-of-type(1) {
            > img {
                height: 100%;
                width: auto;
            }
        }

        > .itemBox:nth-of-type(2) {
            > img {
                height: 40px;
                width: 40px;
            }
        }

        > .itemBox:nth-of-type(3) {
            > img {
                height: 40px;
                width: 40px;
            }
        }
    }

    > .carouselBox {
        width: 100%;
        height: calc(100% - 60px);
        display: flex;
        justify-content: space-between;

        > .point {
            display: flex;
            cursor: pointer;
            align-items: center;
            height: 100%;
            width: 40px;

            > img {
                width: 40px;
                height: 40px;
            }
        }

        > .right {
            > img {
                transform: rotateZ(180deg);
            }
        }

        > .videoBox {
            flex: 1;
            height: 100%;
            position: relative;


            > .box {
                position: absolute;
                width: 100%;
                height: 100%;
            }

            > .videoName {
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                height: 26px;
                background: rgba(0, 0, 0, 0.5);
                font-family: Source Han Sans CN, Source Han Sans CN, serif;
                font-weight: bold;
                font-size: 14px;
                color: #FFFFFF;
                line-height: 22px;
                text-align: center;
            }
        }
    }
}
</style>
