<script>
export default {
  name: "IndustrialParkLoTSupervision"
}
</script>

<script setup>
import ButtonList from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/components/buttonList.vue";
import CameraStatistics from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/components/CameraStatistics.vue";
import VideoDocking from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/components/VideoDocking.vue";
import SmallWeatherStation
  from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/components/SmallWeatherStation.vue";
import SoilMoistureMeter from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/components/SoilMoistureMeter.vue";
import InsectPestSituation
  from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/components/InsectPestSituation.vue";
import {getParkMonitoring} from "@/api/LargeScreen/index.js";
import wendu from "@/assets/images/largeScreen/CameraStatistics/空气温度.png";
import qidu from "@/assets/images/largeScreen/CameraStatistics/空气湿度.png";
import qiangya from "@/assets/images/largeScreen/CameraStatistics/大气压强.png";
import guangzhao from "@/assets/images/largeScreen/CameraStatistics/光照强度.png";
import fengsu from "@/assets/images/largeScreen/CameraStatistics/风速.png";
import fengxiang from "@/assets/images/largeScreen/CameraStatistics/风向.png";
import jiangyu from "@/assets/images/largeScreen/CameraStatistics/降雨量.png";
import fushe from "@/assets/images/largeScreen/CameraStatistics/总辐射.png";
import ecvalue from "@/assets/images/largeScreen/CameraStatistics/ec值.png";
import turang_wendu from "@/assets/images/largeScreen/CameraStatistics/土壤温度.png";
import turang_shidu from "@/assets/images/largeScreen/CameraStatistics/土壤湿度.png";
import turang_shuishi from "@/assets/images/largeScreen/CameraStatistics/土壤水势.png";
import turang_dan from "@/assets/images/largeScreen/CameraStatistics/氮.png";
import turang_ling from "@/assets/images/largeScreen/CameraStatistics/磷.png";
import turang_jia from "@/assets/images/largeScreen/CameraStatistics/钾.png";
import turang_antaidan from "@/assets/images/largeScreen/CameraStatistics/铵态氮.png";
import turang_xiao from "@/assets/images/largeScreen/CameraStatistics/硝态氮.png";
import {useEaseInOutSine} from "@/hook/DigitalAnimation/DigitalAnimation.js";

// let allCamera = [];
const cameraList = ref([]);
const currentShowCamera = ref([]);
const [currentShowCamera_length_source, currentShowCamera_length] = useEaseInOutSine(0);

// 统计摄像头离线和在线
const [cameraOfflineCount_source, cameraOfflineCount] = useEaseInOutSine(0);
const [cameraOnlineCount_source, cameraOnlineCount] = useEaseInOutSine(0);

onMounted(() => {
  getParkMonitoring().then(list => {
    const _allCamera = []; // 取出全部的集合数组里
    const _allCameraObjList = []; // 取出关键需要的字段
    list.forEach(obj => {
      _allCamera.push(...obj.camera_list)
      _allCameraObjList.push({
        camera_list: obj.camera_list,
        subject_name: obj.subject_name
      })
    })

    cameraList.value = [{subject_name: '全部', camera_list: _allCamera}].concat(_allCameraObjList)
    CameraStatisticsREF.value.getIoTMonitoringInTheParkFn('全部');
    currentShowCamera_length_source.value = _allCamera.length;
    currentShowCamera.value = _allCamera;
    setOnlineAndOfflineCountFn();
  })
})

const changeCameraObjFn = (obj) => {
  currentShowCamera_length_source.value = obj.camera_list.length;
  currentShowCamera.value = obj.camera_list;
  setOnlineAndOfflineCountFn();
  CameraStatisticsREF.value.getIoTMonitoringInTheParkFn(obj.subject_name)
}


const setOnlineAndOfflineCountFn = () => {
  let _cameraOnlineCount = 0;
  let _cameraOfflineCount = 0;
  currentShowCamera.value.forEach((obj) => {
    if (obj.equipment_onofflinetype_foreignkey_id === 202511180107) {
      _cameraOnlineCount++;
    } else if (obj.equipment_onofflinetype_foreignkey_id === 202511180108) {
      _cameraOfflineCount++;
    }
  })

  cameraOfflineCount_source.value = _cameraOfflineCount;
  cameraOnlineCount_source.value = _cameraOnlineCount;
}

//  小型气象站的数据
const sendSmallWeatherStationList = ref([]);
const sendSmallWeatherStationFn = (list) => {
  const ls = [];
  list.forEach(obj => {
    ls.push({
      device_name: obj.device_name,
      device_information_list: [
        {
          img: wendu,
          name: "空气温度",
          value: obj.air_temperature
        },
        {
          img: qidu,
          name: "空气湿度",
          value: obj.air_humidity
        },
        {
          img: qiangya,
          name: "大气压强",
          value: obj.atmospheric_pressure
        },
        {
          img: guangzhao,
          name: "光照强度",
          value: obj.illuminance
        },
        {
          img: fengsu,
          name: "风速",
          value: obj.wind_speed
        },
        {
          img: fengxiang,
          name: "风向",
          value: obj.wind_direction
        },
        {
          img: jiangyu,
          name: "降雨量",
          value: obj.rainfall
        },
        {
          img: fushe,
          name: "总辐射",
          value: obj.solar_radiation
        },
      ]
    })
  })
  sendSmallWeatherStationList.value = ls;
}

const sendSoilMoistureMeterList = ref([]);
const sendSoilMoistureMeterFn = (list) => {
  const ls = [];
  list.forEach(obj => {
    ls.push({
      device_name: obj.device_name,
      device_information_list: [
        {
          img: turang_wendu,
          name: "土壤温度",
          value: obj.temperature
        },
        {
          img: turang_shidu,
          name: "土壤湿度",
          value: obj.moisture
        },
        {
          img: ecvalue,
          name: "ec值",
          value: obj.conductivity
        },
        {
          img: turang_shuishi,
          name: "土壤水势",
          value: obj.water_potential
        },
        {
          img: turang_dan,
          name: "氮",
          value: obj.nitrogen
        },
        {
          img: turang_ling,
          name: "磷",
          value: obj.phosphorus
        },
        {
          img: turang_jia,
          name: "钾",
          value: obj.potassium
        },
        {
          img: turang_antaidan,
          name: "铵态氮",
          value: obj.ammonium_nitrate
        },
        {
          img: turang_xiao,
          name: "硝态氮",
          value: obj.nitrite_nitrogen
        },
      ]
    })
  })
  sendSoilMoistureMeterList.value = ls;
}

const insectPestSituationList = ref([]);
const insectPestSituationFn = (list) => {
  const ls = list.map(item => {
    const sum = item.insect_list.reduce((sum, currentObj) => {
      return sum + Number(currentObj.insect_count)
    }, 0)
    return {
      device_name: item.device_name,
      insect_list: item.insect_list,
      insect_image_url: item.insect_image_url.length ? item.insect_image_url[0] : null,
      sum,
      equipment_onofflinetype: item.equipment_onofflinetype
    }
  })
  insectPestSituationList.value = reactive(ls);
}
// 计算视频播放有多少行
const getCurrentCameras_rows_number = computed(() => {
  return Math.ceil(currentShowCamera.value.length / 4)
})

const CameraStatisticsREF = ref(null);
</script>
<template>
    <div class="IndustrialParkLoTSupervision">
        <ButtonList :button-list="cameraList" @sendCameraObj="changeCameraObjFn"/>
        <div class="mainBox">
            <div class="leftBox">
                <CameraStatistics :camera-all-length="currentShowCamera_length"
                                  :offline-count="cameraOfflineCount"
                                  :onlineCount="cameraOnlineCount"
                                  @sendSmallWeatherStation="sendSmallWeatherStationFn"
                                  @sendSoilMoistureMeter="sendSoilMoistureMeterFn"
                                  @insectPestSituation="insectPestSituationFn"
                                  ref="CameraStatisticsREF"
                />
            </div>
            <div class="rightBox">
                <div class=" thin-scrollbar"
                     :class="[getCurrentCameras_rows_number >=2 ? 'line_2' :'line_1' ]">
                    <div class="grid-item " v-for="(obj) in currentShowCamera ">
                        <VideoDocking :title="obj.camera_name" :camera-u-r-l="obj.camera_url"/>
                    </div>
                </div>
                <div class=" thin-scrollbar" :class="[getCurrentCameras_rows_number >=2 ? 'line_1' :'line_2']">
                    <div class="grid-item" v-for="(item) in sendSmallWeatherStationList ">
                        <SmallWeatherStation :title="item.device_name" :items="item.device_information_list"/>
                    </div>
                    <div class="grid-item" v-for="(item) in sendSoilMoistureMeterList ">
                        <SoilMoistureMeter :title="item.device_name" :items="item.device_information_list"/>
                    </div>
                    <div class="grid-item" v-for="item in insectPestSituationList">
                        <InsectPestSituation
                                :title="item.device_name"
                                :sum="item.sum"
                                :insect_list="item.insect_list"
                                :insect_image_url="item.insect_image_url"
                                :equipment_onofflinetype="item.equipment_onofflinetype"
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.IndustrialParkLoTSupervision {
  width: 100%;
  height: 100%;
  position: relative;


  > .mainBox {
    width: 100%;
    height: calc(100% - 40px);
    padding-top: 30px;
    display: flex;

    > .leftBox {
      height: 100%;
      width: 220px;
    }

    > .rightBox {
      padding-left: 30px;
      height: 100%;
      width: calc(100% - 220px);
      display: flex;
      flex-direction: column;
      gap: 20px; /* 设置20px间隔 */

      > .line_2 {
        flex: 2; /* 占2份 */
        width: 100%;
        overflow-y: auto;
        display: grid;
        grid-template-columns: repeat(4, 1fr); /* 4列 */
        gap: 20px; /* 20px间距 */

        > .grid-item {
          height: 200px;
          overflow: hidden;
        }
      }

      > .line_1 {
        overflow-y: auto;
        flex: 1; /* 占1份 */
        width: 100%;
        display: grid;
        grid-template-columns: repeat(4, 1fr); /* 4列 */
        gap: 20px; /* 20px间距 */

        > .grid-item {
          height: 200px;
        }
      }


    }
  }
}
</style>
