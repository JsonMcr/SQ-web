<script>
export default {
  name: "IndicatorRight2",
};
</script>
<script setup>
import {ArrowDownBold} from "@element-plus/icons-vue";
import {getFontSize} from "@/utils/em.js";
import shipingjiankong from "@/assets/images/largeScreen/CameraStatistics/equipment/摄像头.png";
import qxz from "@/assets/images/largeScreen/CameraStatistics/equipment/环境气象站.png";
import turang from "@/assets/images/largeScreen/CameraStatistics/equipment/土壤检测站.png";
import chongqing from "@/assets/images/largeScreen/CameraStatistics/equipment/虫情测报站.png";
import shipingjiankongMapIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/摄像头.png";
import qxzMapIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/气象.png";
import turangMapIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/土壤.png";
import chongqingMapIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/虫情.png";
// import warnningIconMapIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/blink.gif";
import {getDrmEquipments} from "@/api/LargeScreen/index.js";
import {
  useDerongmaAgriculturePark
} from "@/views/LargeScreen/components/MapBox/Mars3dBox/hooks/useDerongmaAgriculturePark";
import {getDrmPlots, getDrmPlotsInfo, getDrmPlotsPlantInfo} from "@/api/LargeScreen/index.js";
import {groupBy} from "lodash-es";

const props = defineProps({
  foldUp: {
    type: Boolean,
    default: false
  },
  callFn: {
    type: Function,
    default: () => (function () {
    })
  }
})

const {
  addPlotDistribution,
  addEquipmentDistribution,
  toggleEquipmentShow,
  toggleEquipmentHide,
  togglePlotWindow
} = useDerongmaAgriculturePark();

const openMainBodyDistributionContent = ref(true);

const baseDistributionList = ref([]);
const showPlotWin = ref(true);

const togglePlotWin = () => {
  showPlotWin.value = !showPlotWin.value;
  togglePlotWindow(showPlotWin.value);
};

const togglePlotWinHide = () => {
  showPlotWin.value = false;
  togglePlotWindow(showPlotWin.value);
};

const showPlotWinFn = (show) => {
  showPlotWin.value = true;
  togglePlotWindow(showPlotWin.value);
}

const openPlotWin = ref(true);

// 点击当前行的事件处理
const rowFn = (item) => {
  item.checked = !item.checked;
  toggleEquipmentShow(item.txt);
};

// 处理主体分布全选
const mainBodyDistributionSelectAll = () => {
  baseDistributionList.value.forEach((item) => {
    if (item.checked) {
      return;
    }
    item.checked = true;
    toggleEquipmentShow(item.txt);
  });
};

// 处理主体分布反选
// const mainBodyDistributionInvertSelection = () => {
//   baseDistributionList.value.forEach((item) => {
//     item.checked = !item.checked;
//     toggleEquipmentShow(item.txt);
//   });
// };

const mainBodyDistributionInvertHide = () => {
  baseDistributionList.value.forEach((item) => {
    item.checked = false;
    toggleEquipmentHide(item.txt);
  });
};

const getAgriculturalPlots = async () => {
  const plots = await getDrmPlots();
  const plotsInfo = await getDrmPlotsInfo();
  const plotPlantInfo = await getDrmPlotsPlantInfo();

  const plotsData = plots.map((item) => {
    const plotInfo = plotsInfo.find((info) => info.plot_name === item.plotName);
    const plantInfo = plotPlantInfo.find((info) => info.plot_name === item.plotName);
    return {
      ...item,
      plotInfo,
      plantInfo,
    };
  });

  addPlotDistribution(plotsData,props.callFn);
};

const getIcon = (type, forMap = false) => {
  if (type === "小型气象站") {
    return forMap ? qxzMapIcon : qxz;
  } else if (type === "土壤墒情仪") {
    return forMap ? turangMapIcon : turang;
  } else if (type === "虫情测报灯") {
    return forMap ? chongqingMapIcon : chongqing;
  } else {
    return forMap ? shipingjiankongMapIcon : shipingjiankong;
  }
};

const getWarningStatus = (item) => {
  return Math.random() >= 0.5;
};

const getEquipments = () => {
  getDrmEquipments().then((res) => {
    const list = [];
    const groupData = groupBy(res, "device_type");
    Object.keys(groupData).forEach((key) => {
      const online = groupData[key].filter((item) => item.equipment_onofflinetype === "在线设备").length;
      const offline = groupData[key].filter((item) => item.equipment_onofflinetype === "离线设备").length;

      list.push({
        txt: key,
        icon: getIcon(key), //TODO 后续换成device_icon_url字段
        checked: true,
        total: groupData[key].length,
        online,
        offline,
      });
    });

    baseDistributionList.value = list;

    // TODO 临时处理icon
    const newList = res.map((item) => {
      return {
        ...item,
        icon: getIcon(item.device_type, false),
        // warnningIcon: getWarningStatus(item) ? warnningIconMapIcon : "",
      };
    });

    addEquipmentDistribution(newList);
  });
};

const initMapScene = async () => {
  // 添加地块图层
  getAgriculturalPlots();
  // 添加设备分布
  getEquipments();
};

onMounted(() => {
  initMapScene();
});

onUnmounted(() => {
});
</script>
<template>
    <div class="indicatorRight" :class="{ foldUp: foldUp }">
        <!--基地分布-->
        <div class="mainBodyDistribution" :class="[{ close: !openMainBodyDistributionContent }]">
            <div class="header">
                <div class="leftBox">
                    <div class="icon"></div>
                    <div class="title">设备分布</div>
                </div>
                <div class="rightBox">
                    <div class="button no-select" @click="mainBodyDistributionSelectAll">显示</div>
                    <div class="icon">/</div>
                    <!-- <div class="button no-select" @click="mainBodyDistributionInvertSelection">反选</div> -->
                    <div class="button no-select" @click="mainBodyDistributionInvertHide">隐藏</div>
                    <el-icon class="iconButton" :class="[{ close: !openMainBodyDistributionContent }]"
                             @click="openMainBodyDistributionContent = !openMainBodyDistributionContent"
                             :size="getFontSize(14)">
                        <ArrowDownBold/>
                    </el-icon>
                </div>
            </div>
            <div class="content thin-scrollbar" v-show="openMainBodyDistributionContent">
                <div class="row" :class="[{ checked: item.checked }]" v-for="item in baseDistributionList"
                     @click="rowFn(item)">
                    <el-image class="img" :src="item.icon" alt="" fit="contain"></el-image>
                    <div :title="item.txt" class="txtBox">
                        <div class="txt">{{ item.txt }} <span class="total">{{ item.total }}</span>个</div>
                        <div class="leftBox">
                            离线:{{ item.offline }}
                            在线:{{ item.online }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!--        地块信息-->
        <div class="plotInformation" :class=[{close:!openPlotWin}]>
            <div class="header">
                <div class="leftBox">
                    <div class="icon"></div>
                    <div class="title">地块管理</div>
                </div>
                <div class="rightBox">
                    <div class="button no-select" @click="showPlotWinFn(true)">显示</div>
                    <div class="icon">/</div>
                    <!-- <div class="button no-select" @click="togglePlotWin">反选</div> -->
                    <div class="button no-select" @click="togglePlotWinHide">隐藏</div>
                    <el-icon class="iconButton" :class="[{ close: !openPlotWin }]"
                             @click="openPlotWin = !openPlotWin"
                             :size="getFontSize(14)">
                        <ArrowDownBold/>
                    </el-icon>
                </div>
            </div>
            <div class="content">
                <div class="row" :class="[{ checked: showPlotWin }]"
                     @click="togglePlotWin">
                    <div class="img"></div>
                    <div class="txtBox">
                        <div class="txt">地块信息</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="less" scoped>

.indicatorRight.foldUp {
  right: 20px;
}

.indicatorRight {
  width: 260px;
  position: absolute;
  top: 40px;
  right: 460px;
  z-index: 1;
  background: rgba(0, 9, 28, 0.5);
  border-radius: 2px 2px 2px 2px;
  border: 1px solid #2768f9;
  padding: 10px 10px 10px 10px;
  transition: left, right 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  > .mainBodyDistribution.close {
    height: 50px;
  }

  > .mainBodyDistribution {
    height: 180px;
    transition: height 300ms linear;
    overflow-y: hidden;

    > .header {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 30px;

      > .leftBox {
        display: flex;
        align-items: center;
        justify-content: center;

        > .icon {
          width: 4px;
          height: 16px;
          background: #2768f9;
          margin-right: 10px;
        }

        > .title {
          font-family: Source Han Sans CN, Source Han Sans CN, serif;
          font-weight: bold;
          font-size: 16px;
          color: #ffffff;
        }
      }

      > .rightBox {
        display: flex;
        align-items: center;
        justify-content: center;
        color: #1a66ff;
        font-size: 14px;

        > .button {
          cursor: pointer;
        }

        > .button:hover {
          font-weight: bold;
          color: #3b7cfe;
        }

        > .icon {
          margin: 0 2px 0 2px;
        }

        > .iconButton {
          cursor: pointer;
          margin-left: 4px;
          transition: all 0.2s linear;
        }

        > .iconButton.close {
          transform: rotateX(180deg);
        }
      }
    }

    > .content {
      width: 100%;
      height: calc(180px - 30px);
      overflow-y: auto;

      > .row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 2px 0 5px 0;
        cursor: pointer;
        border: 1px solid transparent;

        > .img {
          width: 30px;
          height: 30px;
          opacity: 0.6;
        }

        > .txtBox {
          flex: 1;
          padding-left: 4px;
          padding-right: 2px;
          font-family: Source Han Sans CN, Source Han Sans CN, serif;
          font-weight: 400;
          font-size: 14px;
          color: #ffffff;
          text-overflow: ellipsis;
          overflow: hidden;
          word-break: break-all;
          white-space: nowrap;
          display: flex;
          justify-content: space-between;

          .total {
            font-family: DIN, DIN, serif;
            font-weight: bold;
            font-size: 14px;
            color: #ffd930;
          }
        }
      }

      > .row.checked {
        background: linear-gradient(90deg, rgba(44, 171, 241, 0) 0%, rgba(35, 98, 237, 0.2) 49%, rgba(44, 171, 241, 0) 100%);
        border-radius: 0;
        border: 1px solid;
        border-image: linear-gradient(90deg, rgba(35, 98, 237, 0), rgba(44, 171, 241, 1), rgba(35, 98, 237, 0)) 1 1;

        > .img {
          opacity: 1;
        }

        > .txt {
          font-family: Source Han Sans CN, Source Han Sans CN, serif;
          font-weight: bold;
          font-size: 14px;
          color: #ffffff;
          line-height: 22px;
          //text-shadow: 0 0 4px #1B66FB;
        }
      }
    }
  }

  > .plotInformation.close {
    height: 30px;
  }

  > .plotInformation {
    height: 80px;
    transition: height 300ms linear;
    overflow-y: hidden;

    > .header {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 30px;

      > .leftBox {
        display: flex;
        align-items: center;
        justify-content: center;

        > .icon {
          width: 4px;
          height: 16px;
          background: #2768f9;
          margin-right: 10px;
        }

        > .title {
          font-family: Source Han Sans CN, Source Han Sans CN, serif;
          font-weight: bold;
          font-size: 16px;
          color: #ffffff;
        }
      }

      > .rightBox {
        display: flex;
        align-items: center;
        justify-content: center;
        color: #1a66ff;
        font-size: 14px;

        > .button {
          cursor: pointer;
        }

        > .button:hover {
          font-weight: bold;
          color: #3b7cfe;
        }

        > .icon {
          margin: 0 2px 0 2px;
        }

        > .iconButton {
          cursor: pointer;
          margin-left: 4px;
          transition: all 0.2s linear;
        }

        > .iconButton.close {
          transform: rotateX(180deg);
        }
      }
    }

    > .content {
      width: 100%;
      height: 50px;

      > .row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 2px 0 5px 0;
        cursor: pointer;
        border: 1px solid transparent;

        > .img {
          width: 30px;
          height: 30px;
          opacity: 0.6;
        }

        > .txtBox {
          flex: 1;
          padding-left: 4px;
          padding-right: 2px;
          font-family: Source Han Sans CN, Source Han Sans CN, serif;
          font-weight: 400;
          font-size: 14px;
          color: #ffffff;
          text-overflow: ellipsis;
          overflow: hidden;
          word-break: break-all;
          white-space: nowrap;
          display: flex;
          justify-content: space-between;

          .total {
            font-family: DIN, DIN, serif;
            font-weight: bold;
            font-size: 14px;
            color: #ffd930;
          }
        }
      }

      > .row.checked {
        background: linear-gradient(90deg, rgba(44, 171, 241, 0) 0%, rgba(35, 98, 237, 0.2) 49%, rgba(44, 171, 241, 0) 100%);
        border-radius: 0;
        border: 1px solid;
        border-image: linear-gradient(90deg, rgba(35, 98, 237, 0), rgba(44, 171, 241, 1), rgba(35, 98, 237, 0)) 1 1;

        > .img {
          opacity: 1;
        }

        > .txt {
          font-family: Source Han Sans CN, Source Han Sans CN, serif;
          font-weight: bold;
          font-size: 14px;
          color: #ffffff;
          line-height: 22px;
          //text-shadow: 0 0 4px #1B66FB;
        }
      }
    }
  }
}

.switch {
  display: flex;
  padding-left: 14px;
  padding-right: 2px;
  font-family: Source Han Sans CN, Source Han Sans CN, serif;
  font-weight: 400;
  font-size: 14px;
  color: #ffffff;
  text-overflow: ellipsis;
  overflow: hidden;
  word-break: break-all;
  white-space: nowrap;
  align-items: center;

  > .txt {
    padding-right: 14px;
  }
}
</style>
