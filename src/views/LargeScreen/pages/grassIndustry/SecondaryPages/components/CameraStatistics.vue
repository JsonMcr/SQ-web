<script>
export default {
  name: "CameraStatistics"
}
</script>

<script setup>
import camera_1 from "@/assets/images/largeScreen/CameraStatistics/camera_1.png";
import qxz from "@/assets/images/largeScreen/CameraStatistics/小型气象站.png";
import turang from "@/assets/images/largeScreen/CameraStatistics/土壤墒情仪.png";
import chongqing from "@/assets/images/largeScreen/CameraStatistics/虫情测报灯.png";
import {getIoTMonitoringInThePark} from "@/api/LargeScreen/index.js";
import {formatNumber_int} from "@/utils/number.js";
import {useEaseInOutSine} from "@/hook/DigitalAnimation/DigitalAnimation.js";

defineProps({
  onlineCount: {
    type: Number,
    default: 0
  },
  offlineCount: {
    type: Number,
    default: 0
  },
  cameraAllLength: {
    type: Number,
    default: 0
  }
})

const emits = defineEmits(["sendSmallWeatherStation", "sendSoilMoistureMeter", "insectPestSituation"])
const deviceList = reactive(
  [
    {
      img: qxz,
      name: "小型气象站",
      sumNumber: 0,
      onlineNumber: 0,
      offlineNumber: 0,
    },
    {
      img: turang,
      name: "土壤墒情仪",
      sumNumber: 0,
      onlineNumber: 0,
      offlineNumber: 0,
    },
    {
      img: chongqing,
      name: "虫情测报灯",
      sumNumber: 0,
      onlineNumber: 0,
      offlineNumber: 0,
    },
  ])


onMounted(() => {
  //   三个设备的统计处理
  // getIoTMonitoringInThePark().then(response => {
  //   const keys = Object.keys(response);
  //   keys.forEach(key => {
  //     deviceList.forEach(obj => {
  //       if (key === obj.name) {
  //         const [source_0, outputValue_0] = useEaseInOutSine(0);
  //         obj.sumNumber = outputValue_0;
  //         source_0.value = response[key].length;
  //         let onlineNumber = 0;
  //         let offlineNumber = 0;
  //
  //         const [source_1, outputValue_1] = useEaseInOutSine(0);
  //         const [source_2, outputValue_2] = useEaseInOutSine(0);
  //
  //         obj.onlineNumber = outputValue_1;
  //         obj.offlineNumber = outputValue_2;
  //         response[key].forEach(obj => {
  //           if (obj['equipment_onofflinetype'] === '离线设备') {
  //             offlineNumber++;
  //           } else if (obj['equipment_onofflinetype'] === '在线设备') {
  //             onlineNumber++;
  //           }
  //         })
  //         source_1.value = onlineNumber;
  //         source_2.value = offlineNumber
  //       }
  //     })
  //   })
  //   const smallWeatherStation = response['小型气象站'];
  //   if (smallWeatherStation) {
  //     emits('sendSmallWeatherStation', smallWeatherStation)
  //   }
  //
  //   const sendSoilMoistureMeter = response['土壤墒情仪'];
  //   if (sendSoilMoistureMeter) {
  //     emits('sendSoilMoistureMeter', sendSoilMoistureMeter)
  //   }
  //
  //   const insectPestSituation = response['虫情测报灯'];
  //   if (insectPestSituation) {
  //     emits('insectPestSituation', insectPestSituation);
  //   }
  // })
})

//  根据条件获取当前数据
const getIoTMonitoringInTheParkFn = (subjectName) => {
  //   三个设备的统计处理
  getIoTMonitoringInThePark(subjectName).then(response => {
    const keys = Object.keys(response);
    keys.forEach(key => {
      deviceList.forEach(obj => {
        if (key === obj.name) {
          const [source_0, outputValue_0] = useEaseInOutSine(0);
          obj.sumNumber = outputValue_0;
          source_0.value = response[key].length;
          let onlineNumber = 0;
          let offlineNumber = 0;

          const [source_1, outputValue_1] = useEaseInOutSine(0);
          const [source_2, outputValue_2] = useEaseInOutSine(0);

          obj.onlineNumber = outputValue_1;
          obj.offlineNumber = outputValue_2;
          response[key].forEach(obj => {
            if (obj['equipment_onofflinetype'] === '离线设备') {
              offlineNumber++;
            } else if (obj['equipment_onofflinetype'] === '在线设备') {
              onlineNumber++;
            }
          })
          source_1.value = onlineNumber;
          source_2.value = offlineNumber
        }
      })
    })
    const smallWeatherStation = response['小型气象站'];

    emits('sendSmallWeatherStation', smallWeatherStation || [])

    const sendSoilMoistureMeter = response['土壤墒情仪'];

    emits('sendSoilMoistureMeter', sendSoilMoistureMeter || [])

    const insectPestSituation = response['虫情测报灯'];

    emits('insectPestSituation', insectPestSituation || []);
  })
}

defineExpose({
  getIoTMonitoringInTheParkFn
})
</script>

<template>
    <div class="CameraStatistics">
        <div class="row item_1">
            <div class="cameraBox">
                <img class="img breathing-smooth" :src="camera_1" alt="">
                <div class="txtBox">
                    <div class="number">{{ formatNumber_int(cameraAllLength) }}</div>
                    <div class="txt">接入视频监控</div>
                </div>
            </div>
        </div>
        <div class="row item_2">
            <div class="monitorBox">
                <span class="icon online"></span>
                <span class="txt">监控在线</span>
                <span class="number">{{ formatNumber_int(onlineCount) }}</span>
            </div>
            <div class="monitorBox">
                <span class="icon offline"></span>
                <span class="txt">监控离线</span>
                <span class="number ">{{ formatNumber_int(offlineCount) }}</span>
            </div>
        </div>
        <div class="row item_3">
            <div class="itemCameraBox" v-for="item in deviceList">
                <div class="leftBox">
                    <div class="imgBox">
                        <img :src="item.img" alt="">
                        <p class="name">{{ item.name }}</p>
                    </div>
                    <span class="sumNumber">{{ formatNumber_int(item.sumNumber) }}</span>
                </div>
                <div class="rightBox">
                    <div class="row">
                        <div class="txtBox">
                            <span class="icon online"></span>
                            <span class="txt">在线</span>
                        </div>
                        <div class="numberBox">{{ formatNumber_int(item.onlineNumber) }}</div>
                    </div>
                    <div class="row">
                        <div class="txtBox">
                            <span class="icon offline"></span>
                            <span class="txt">离线</span>
                        </div>
                        <div class="numberBox">{{ formatNumber_int(item.offlineNumber) }}</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.CameraStatistics {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  //gap: 10px;

  > .row {
    flex: 1;
    width: 100%;
  }

  > .item_1 {
    > .cameraBox {
      width: 100%;
      height: 100%;
      background-image: url("@/assets/images/largeScreen/CameraStatistics/camera_2.png");
      background-size: 210px auto;
      background-repeat: no-repeat;
      background-position: center center;
      text-align: center;
      position: relative;

      > .img {
        width: 90px;
        height: auto;
      }

      > .txtBox {
        position: absolute;
        bottom: 0;
        width: 100%;
        height: 80px;
        background: linear-gradient(90deg, rgba(35, 98, 237, 0) 0%, rgba(35, 98, 237, 0.3) 50%, rgba(35, 98, 237, 0) 100%);
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding-top: 10px;

        > .number {
          font-family: DIN, DIN, serif;
          font-weight: bold;
          font-size: 30px;
          color: #F8C541;
          text-align: center;
        }

        > .txt {
          font-family: Source Han Sans CN, Source Han Sans CN, serif;
          font-weight: 400;
          font-size: 16px;
          color: #FFFFFF;
          text-align: center;
        }
      }
    }
  }

  > .item_2 {
    display: flex;
    flex-direction: column;
    justify-content: center;

    > .monitorBox {
      width: 100%;
      height: 106px;
      background-image: url("@/assets/images/largeScreen/CameraStatistics/monitorBox.png");
      background-size: 100% 100%;
      display: flex;
      justify-content: center;
      align-items: center;

      > .icon {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        display: inline-block;
        margin-right: 6px;
      }

      > .online {
        background: #08C261;
      }

      > .offline {
        background-color: #B2B2B2;
      }

      > .txt {
        font-family: Source Han Sans CN, Source Han Sans CN, serif;
        font-weight: 400;
        font-size: 16px;
        color: #FFFFFF;
      }

      > .number {
        padding-left: 30px;
        font-family: DIN, DIN, serif;
        font-weight: bold;
        font-size: 24px;
        color: #FFFFFF;
      }
    }
  }

  > .item_3 {
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    > .itemCameraBox {
      width: 100%;
      display: flex;
      justify-content: space-between;

      > .leftBox {
        display: flex;
        align-items: center;

        > .imgBox {
          > img {
            width: 80px;
            height: 70px;
          }

          > .name {
            margin: 0;
            padding: 0;
            text-align: center;
            font-family: Source Han Sans CN, Source Han Sans CN, serif;
            font-weight: 400;
            font-size: 14px;
            color: rgba(255, 255, 255, 0.8);
          }
        }

        > .sumNumber {
          font-family: DIN, DIN, serif;
          font-weight: bold;
          font-size: 24px;
          color: #F8C541;
        }
      }

      > .rightBox {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding-left: 20px;

        > .row {
          width: 100%;
          display: flex;
          justify-content: space-between;

          > .txtBox {
            > .icon {
              width: 8px;
              height: 8px;
              border-radius: 50%;
              display: inline-block;
              margin-right: 6px;
            }

            > .online {
              background: #08C261;
            }

            > .offline {
              background-color: #B2B2B2;
            }

            > .txt {
              font-family: Source Han Sans CN, Source Han Sans CN, serif;
              font-weight: 400;
              font-size: 14px;
              color: #FFFFFF;
            }
          }

          > .numberBox {
            font-family: DIN, DIN, serif;
            font-weight: bold;
            font-size: 20px;
            color: #FFFFFF;
          }
        }
      }
    }
  }
}

.breathing-smooth {
  animation: breathing-smooth 4s ease-in-out infinite;
}

@keyframes breathing-smooth {
  0%, 100% {
    opacity: 0.8;
    transform: scale(0.98);
  }
  50% {
    opacity: 1;
    transform: scale(1.1);
  }
}
</style>
