<script>
export default {
  name: "IndicatorRight2",
};
</script>
<script setup>
import {
  getBaseDistribution,
  getTownGrassYield,
  getTownGrassYield_info,
} from "@/api/LargeScreen/index.js";
import { ArrowDownBold } from "@element-plus/icons-vue";
import { getFontSize } from "@/utils/em.js";
// import globLeafletMap from "@/views/LargeScreen/components/MapBox/LeafletBox/utils/globLeafletMap.js";
// import tomato from "@/assets/images/largeScreen/leafletMapIcon/markers/tomato.png";
// import grassIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/grass.png";
import naturalPastureIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/natural_pasture.png";
import sownPastureIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/sown_pasture.png";
// import hoverIcon_img from "@/assets/images/largeScreen/leafletMapIcon/markers/hoverIcon.png";
// import normalIcon_img from "@/assets/images/largeScreen/leafletMapIcon/markers/normalIcon.png";
import { getFirstImage } from "@/utils/getData.js";
import { useGrassModule } from "@/views/LargeScreen/components/MapBox/Mars3dBox/hooks/useGrassModule";
import { useLayerGroup } from "@/views/LargeScreen/components/MapBox/Mars3dBox/hooks/useLayerGroup3D";

const {
  addDistribution,
  addYieldPopup,
  toggleIconShow,
  toggleIconHide,
  highlightIcon,
  unhighlightIcon,
} = useGrassModule();

const layerGroup = useLayerGroup();

const props = defineProps({
  clickRightIcon: {
    type: Function,
    default: () => () => {},
  },
});
const openMainBodyDistributionContent = ref(true);
const openPastureDistributionContent = ref(true);

const baseDistributionList = reactive([]);

const pastureList = reactive([
  {
    txt: "天然草场",
    icon: naturalPastureIcon,
    checked: false,
  },
  {
    txt: "人工草场",
    icon: sownPastureIcon,
    checked: false,
  },
]);

let naturalPastureLayer = null;
let sownPastureLayer = null;

// 点击当前行的事件处理

const rowFn = (item) => {
  item.checked = !item.checked;
  toggleIconShow(item.recordId);

  // item?.markerCollect?.markerBG?.setOpacity(Number(item.checked));
  // item?.markerCollect?.markerLogo?.setOpacity(Number(item.checked));
};

// 处理主体分布全选
const mainBodyDistributionSelectAll = () => {
  baseDistributionList.forEach((item) => {
    if (item.checked) {
      return;
    }
    item.checked = true;
    toggleIconShow(item.recordId);
    // item?.markerCollect?.markerBG?.setOpacity(Number(item.checked));
    // item?.markerCollect?.markerLogo?.setOpacity(Number(item.checked));
  });
};

// 处理主体分布反选
const mainBodyDistributionInvertSelection = () => {
  baseDistributionList.forEach((item) => {
    item.checked = !item.checked;
    toggleIconShow(item.recordId);

    // item?.markerCollect?.markerBG?.setOpacity(Number(item.checked));
    // item?.markerCollect?.markerLogo?.setOpacity(Number(item.checked));
  });
};

const mainBodyDistributionInvertHide = () => {
  baseDistributionList.forEach((item) => {
    item.checked = false;
    toggleIconHide(item.recordId);
    // item?.markerCollect?.markerBG?.setOpacity(Number(item.checked));
    // item?.markerCollect?.markerLogo?.setOpacity(Number(item.checked));
  });
};

const pastureDistributionSelectAll = () => {
  pastureList.forEach((item) => {
    if (item.checked) {
      return;
    }
    item.checked = true;
    const layer =
      item.txt === "人工草场" ? sownPastureLayer : naturalPastureLayer;
    layer.show = !layer.show;
  });
};

// const pastureDistributionInvertSelection = () => {
//   pastureList.forEach((item) => {
//     item.checked = !item.checked;
//     const layer =
//       item.txt === "人工草场" ? sownPastureLayer : naturalPastureLayer;
//     layer.show = !layer.show;
//   });
// };

// 隐藏草场分布图层
const pastureDistributionInverHide = () => {
  pastureList.forEach((item) => {
    item.checked = false;
    const layer =
      item.txt === "人工草场" ? sownPastureLayer : naturalPastureLayer;
    layer.show = false;
  });
};

const pastureRowFn = (item) => {
  const layer =
    item.txt === "人工草场" ? sownPastureLayer : naturalPastureLayer;
  layer.show = !layer.show;
  item.checked = !item.checked;
};

const createPastureLayer = () => {
  // 人工草
  sownPastureLayer = new mars3d.layer.XyzLayer({
    url: "https://gisshiqu.shiqusz.cn/tiles/sown_pasture/{z}/{x}/{y}.png",
    minimumLevel: 8,
    maximumLevel: 14,
    rectangle: {
      xmin: 96.410097,
      xmax: 99.826435,
      ymin: 32.161974,
      ymax: 34.621245,
    },
    errorTileUrl: "/img/empty.png",
    show: false,
  });

  layerGroup.addLayer(sownPastureLayer);

  // 天然草
  naturalPastureLayer = new mars3d.layer.XyzLayer({
    url: "https://gisshiqu.shiqusz.cn/tiles/natural_pasture/{z}/{x}/{y}.png",
    minimumLevel: 8,
    maximumLevel: 14,
    rectangle: {
      xmin: 96.410097,
      xmax: 99.826435,
      ymin: 32.161974,
      ymax: 34.621245,
    },
    errorTileUrl: "/img/empty.png",
    show: false,
  });

  layerGroup.addLayer(naturalPastureLayer);
};

onMounted(() => {
  getBaseDistribution().then((data) => {
    data?.forEach((item) => {
      baseDistributionList.push({
        icon: item.icon[0],
        txt: item.subject_name,
        subject_name: item.subject_name,
        checked: true,
        latLng: item.icon_position,
        recordId: item.recordId,
        screenId: item.screenId,
        alt: item.subject_name,
        description: item.description,
        markerCollect: {},
        cover_image: getFirstImage(item.cover_image),
        jump_url: item.jump_url,
        video_url: item.video_url,
        park_type: item.park_type,
      });
    });

    addDistribution(baseDistributionList, props.clickRightIcon, setVideoURLFn);

    // 创建牧草图层
    createPastureLayer();
    // addMarkerToLeafletMap(baseDistributionList)
  });

  getTownGrassYield_info().then((data) => {
    addYieldPopup(data);
  });
});

onUnmounted(() => {
  clearMarker();
});

// addMarker to leafletMap
const markerList = [];

// 清空这个组件的marker
const clearMarker = () => {
  while (markerList.length) {
    const marker = markerList.pop();
    marker.remove();
  }
};

// 找到点击的 marker，找到数组中的对应数据。
const emits = defineEmits(["clickMarker", "setVideoURL"]);
const findMainBodyDistributionList = (alt) => {
  const result = baseDistributionList.filter((obj) => {
    return obj.alt === alt;
  });

  if (result.length) {
    console.log(result[0]);
    emits("clickMarker", result[0]);
  }
};

const setVideoURLFn = (video_url) => {
  emits("setVideoURL", video_url);
};
</script>
<template>
  <div class="indicatorRight">
    <!--基地分布-->
    <div
      class="mainBodyDistribution"
      :class="[{ close: !openMainBodyDistributionContent }]"
    >
      <div class="header">
        <div class="leftBox">
          <div class="icon"></div>
          <div class="title">基地分布</div>
        </div>
        <div class="rightBox">
          <div class="button no-select" @click="mainBodyDistributionSelectAll">
            显示
          </div>
          <div class="icon">/</div>
          <!-- <div class="button no-select" @click="mainBodyDistributionInvertSelection">反选</div> -->
          <div class="button no-select" @click="mainBodyDistributionInvertHide">
            隐藏
          </div>
          <el-icon
            class="iconButton"
            :class="[{ close: !openMainBodyDistributionContent }]"
            @click="
              openMainBodyDistributionContent = !openMainBodyDistributionContent
            "
            :size="getFontSize(14)"
          >
            <ArrowDownBold />
          </el-icon>
        </div>
      </div>
      <div
        class="content thin-scrollbar"
        :class="{ close: !openMainBodyDistributionContent }"
      >
        <div
          class="row"
          :class="[{ checked: item.checked }]"
          v-for="item in baseDistributionList"
          @click="rowFn(item)"
        >
          <!-- @mouseenter="highlightIcon(item.recordId)"
                              @mouseleave="unhighlightIcon(item.recordId)" -->
          <el-image
            class="img"
            :src="item.icon"
            alt=""
            fit="contain"
            @error="item.icon = ''"
          >
            <!--                        <template #error>-->
            <!--                            <el-image class="img" :src="img_url" alt=""></el-image>-->
            <!--                        </template>-->
            <template #placeholder> ' '</template>
          </el-image>
          <div :title="item.txt" class="txt">{{ item.txt }}</div>
        </div>
      </div>
    </div>
    <div
      class="mainBodyDistribution mucao"
      :class="[{ close: !openPastureDistributionContent }]"
    >
      <div class="header">
        <div class="leftBox">
          <div class="icon"></div>
          <div class="title">草场分布</div>
        </div>
        <div class="rightBox">
          <div class="button no-select" @click="pastureDistributionSelectAll">
            显示
          </div>
          <div class="icon">/</div>
          <!-- <div
            class="button no-select"
            @click="pastureDistributionInvertSelection"
          >
            反选
          </div> -->
          <div
            class="button no-select"
            @click="pastureDistributionInverHide"
          >
            隐藏
          </div>
          <el-icon
            class="iconButton"
            :class="[{ close: !openPastureDistributionContent }]"
            @click="
              openPastureDistributionContent = !openPastureDistributionContent
            "
            :size="getFontSize(14)"
          >
            <ArrowDownBold />
          </el-icon>
        </div>
      </div>
      <div
        class="content thin-scrollbar"
        :class="[{ close: !openPastureDistributionContent }]"
      >
        <div
          class="row"
          :class="[{ checked: item.checked }]"
          v-for="item in pastureList"
          @click="pastureRowFn(item)"
        >
          <el-image
            class="img"
            :src="item.icon"
            alt=""
            fit="contain"
            @error="item.icon = ''"
          ></el-image>
          <div :title="item.txt" class="txt">{{ item.txt }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.indicatorRight {
  width: 220px;
  position: absolute;
  top: 110px;
  right: 10px;

  > .mainBodyDistribution {
    margin-bottom: 4px;
    background: rgba(0, 9, 28, 0.5);
    border-radius: 2px 2px 2px 2px;
    border: 1px solid #2768f9;
    max-height: 240px;
    width: 100%;
    padding: 10px;
    overflow-y: hidden;
    transition: max-height 300ms linear;

    > .header {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 20px;
      margin-bottom: 10px;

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
          //font-weight: bold;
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
      max-height: calc(240px - 40px - 20px);
      overflow-y: auto;
      transition: max-height 300ms linear;

      &.close {
        max-height: 0;
        overflow-y: hidden;
      }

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

        > .txt {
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
        }
      }

      > .row.checked {
        background: linear-gradient(
          90deg,
          rgba(44, 171, 241, 0) 0%,
          rgba(35, 98, 237, 0.2) 49%,
          rgba(44, 171, 241, 0) 100%
        );
        border-radius: 0px 0px 0px 0px;
        border: 1px solid;
        border-image: linear-gradient(
            90deg,
            rgba(35, 98, 237, 0),
            rgba(44, 171, 241, 1),
            rgba(35, 98, 237, 0)
          )
          1 1;

        > .img {
          opacity: 1;
        }

        > .txt {
          font-family: Source Han Sans CN, Source Han Sans CN, serif;
          font-weight: bold;
          font-size: 14px;
          color: rgba(255, 255, 255, 1);
          line-height: 22px;
          //text-shadow: 4px 2px 4px #1B66FB;
        }
      }
    }
  }

  > .mainBodyDistribution.close,
  .mainBodyDistribution.mucao.close {
    max-height: 43px;
  }

  .mainBodyDistribution.mucao {
    max-height: calc(12.5vw - 5.2vw);

    > .content {
      max-height: calc(12.5vw - 2.08333vw - 1.04167vw - 5.2vw);
    }
  }
}
</style>
