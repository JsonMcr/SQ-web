<script>
export default {
  name: "IndicatorRight2_derongma_2",
};
</script>

<script setup>
import shipingjiankong from "@/assets/images/largeScreen/CameraStatistics/视频监控.png";
import qxz from "@/assets/images/largeScreen/CameraStatistics/小型气象站_2.png";
import turang from "@/assets/images/largeScreen/CameraStatistics/土壤墒情仪_2.png";
import chongqing from "@/assets/images/largeScreen/CameraStatistics/虫情测报灯_2.png";
import shipingjiankongMapIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/摄像头.png";
import { useEaseInOutSine } from "@/hook/DigitalAnimation/DigitalAnimation.js";
import { formatNumber_int } from "@/utils/number.js";
import { getDrmEquipments } from "@/api/LargeScreen/index.js";
import { groupBy } from "lodash-es";

const list = ref([]);

const getIcon = (type) => {
  if (type === "小型气象站") {
    return qxz;
  } else if (type === "土壤墒情仪") {
    return turang;
  } else if (type === "虫情测报灯") {
    return chongqing;
  } else {
    return shipingjiankong;
  }
};

const getEquipments = () => {
  getDrmEquipments().then((res) => {
    const newList = [];
    const groupData = groupBy(res, "device_type");
    Object.keys(groupData).forEach((key) => {
      const online = groupData[key].filter((item) => item.equipment_onofflinetype === "在线设备").length;
      const offline = groupData[key].filter((item) => item.equipment_onofflinetype === "离线设备").length;
      newList.push({
        img: getIcon(key),
        name: key,
        number: groupData[key].length,
        online,
        offline,
      });
    });

    list.value = newList;
  });
};

onMounted(() => {
  getEquipments();
  //   list.forEach((obj) => {
  //     const [source, outputValue] = useEaseInOutSine(0);
  //     obj.number = outputValue;
  //     source.value = 10;
  //   });
});
</script>
<template>
  <div class="indicatorRight2_derongma_2">
    <div class="rowBox" v-for="item in list">
      <el-image class="img" :src="item.img" alt="" fit="contain"> </el-image>
      <div class="informationBox">
        <div class="nameBox">
          <div class="name">{{ item.name }}：</div>
          <div class="number">{{ formatNumber_int(item.number) }}</div>
        </div>
        <div class="onlineBox">
          <div class="online">在线：{{ item.online }}</div>
          <div class="offline">离线：{{ item.offline }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.indicatorRight2_derongma_2 {
  z-index: 1;
  width: 220px;
  height: 234px;
  padding: 14px;
  position: absolute;
  bottom: 110px;
  right: 480px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  background-image: url("@/assets/images/largeScreen/CameraStatistics/监测站背景.png");
  background-size: 100% 100%;
  background-repeat: no-repeat;

  > .rowBox:not(:last-of-type) {
    > .informationBox {
      border-image: linear-gradient(90deg, rgba(39, 104, 249, 0.1) 0%, rgba(39, 104, 249, 0.3) 20%, #2768f9 50%, rgba(39, 104, 249, 0.3) 80%, rgba(39, 104, 249, 0.1) 100%) 1;
    }
  }

  > .rowBox {
    display: flex;
    align-items: center;
    flex: 1;

    > .img {
      width: 50px;
    }

    > .informationBox {
      padding-left: 7px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      height: 100%;
      color: white;
      border-bottom: 2px solid transparent;

      > div {
        display: flex;
        align-items: baseline;
      }

      > .nameBox {
        padding-bottom: 4px;

        > .name {
          font-family: Source Han Sans CN, Source Han Sans CN, serif;
          font-weight: 400;
          font-size: 16px;
          color: #ffffff;
        }

        > .number {
          font-family: DIN, DIN, serif;
          font-weight: bold;
          font-size: 26px;
          color: #ffd930;
        }
      }

      > .onlineBox {
        font-family: Source Han Sans CN, Source Han Sans CN, serif;
        font-weight: 400;
        font-size: 14px;
        color: #9cc7f0;

        > .online {
          padding-right: 12px;
        }
      }
    }
  }
}
</style>
