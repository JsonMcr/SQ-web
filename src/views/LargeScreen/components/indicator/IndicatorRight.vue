<script>
export default {
  name: "IndicatorRight",
};
</script>
<script setup>
import {
  // getTownshipStatistics,
  topicDistribution,
  getTownYakYield,
  getTownSheepYield,
  getTownGrassYield_info
} from "@/api/LargeScreen/index.js";
import {ArrowDownBold} from "@element-plus/icons-vue";
import hongqi from "@/assets/images/largeScreen/tag/hongqi.png";
import location from "@/assets/images/largeScreen/tag/location.png";
import loop from "@/assets/images/largeScreen/tag/loop.png";
import fork from "@/assets/images/largeScreen/tag/fork.png";
import {getFontSize} from "@/utils/em.js";
import globLeafletMap from "@/views/LargeScreen/components/MapBox/LeafletBox/utils/globLeafletMap.js";
// import tomato from "@/assets/images/largeScreen/leafletMapIcon/markers/tomato.png";
import hoverIcon_img from "@/assets/images/largeScreen/leafletMapIcon/markers/hoverIcon.png";
import normalIcon_img from "@/assets/images/largeScreen/leafletMapIcon/markers/normalIcon.png";

import {useOverviewModule} from "@/views/LargeScreen/components/MapBox/Mars3dBox/hooks/useOverviewModule";


const {addDistribution, toggleIconShow, toggleIconHide,toggleMainArea, addYieldPopup} = useOverviewModule();

const openMainBodyDistributionContent = ref(true);
const openRegionalDistribution = ref(true);

const mainBodyDistributionList = reactive([]);

const regionalDistributionList = reactive([
  {
    icon: hongqi,
    txt: "一中心",
    checked: true,
  },
  {
    icon: fork,
    txt: "两带",
    checked: true,
  },
  {
    icon: loop,
    txt: "三区",
    checked: true,
  },
  {
    icon: location,
    txt: "四基地",
    checked: true,
  },
]);

// 点击当前行的事件处理

const rowFn = (item) => {
  item.checked = !item.checked;
  toggleIconShow(item.recordId);
  // item?.markerCollect?.markerBG.setOpacity(Number(item.checked));
  // item?.markerCollect?.markerLogo.setOpacity(Number(item.checked));
};

const regionalRowFn = (item) => {
  item.checked = !item.checked;
  toggleMainArea(item.txt);
  // item?.markerCollect?.markerBG.setOpacity(Number(item.checked));
  // item?.markerCollect?.markerLogo.setOpacity(Number(item.checked));
};

// 处理主体分布全选
const mainBodyDistributionSelectAll = () => {
  mainBodyDistributionList.forEach((item) => {
    if (item.checked) {
      return;
    }
    item.checked = true;
    toggleIconShow(item.recordId);
  });
};

// 处理主体分布反选
const mainBodyDistributionInvertSelection = () => {
  mainBodyDistributionList.forEach((item) => {
    item.checked = !item.checked;
    toggleIconShow(item.recordId);
  });
};

// 处理主体分布反选隐藏
const mainBodyDistributionHideAll = () => {
  mainBodyDistributionList.forEach((item) => {
    item.checked = false;
    toggleIconHide(item.recordId);
  });
};

// 点击乡镇地图色块的弹框
const getAllYieldData = async () => {
  const grassData = await getTownGrassYield_info();
  const yakData = await getTownYakYield();
  const sheepYieldData = await getTownSheepYield();
  const data = [...grassData, ...yakData, ...sheepYieldData];

  const dictObj = {}
  data.forEach(itemObj => {
    let obj = dictObj[itemObj.township_name];
    if (obj) {
      dictObj[itemObj.township_name] = {
        ...obj,
        ...itemObj
      }
    } else {
      dictObj[itemObj.township_name] = {
        ...itemObj
      }
    }
  })

  const valuesArray = Object.values(dictObj);

  // getTownshipStatistics().then(data => {
  addYieldPopup(valuesArray);
  // })
};

function getFirstImage(data) {
  if (!data) return null;

  // 如果是字符串且非空
  if (typeof data === 'string') {
    return null;
  }

  // 如果是数组且有内容
  if (Array.isArray(data) && data.length > 0) {
    return data[0];
  }

  return null;
}


onMounted(() => {
  topicDistribution().then((data) => {
    data?.forEach((item) => {
      mainBodyDistributionList.push({
        icon: getFirstImage(item.icon),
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

    addDistribution(mainBodyDistributionList, setVideoURLFn);
    getAllYieldData();
    // addMarkerToLeafletMap(mainBodyDistributionList)
  });
});

onUnmounted(() => {
  clearMarker();
});

// addMarker to leafletMap
const markerList = [];
const addMarkerToLeafletMap = (mainBodyMarkerList = []) => {
  //   先清空之前的
  clearMarker();

  mainBodyMarkerList.forEach((obj) => {
    const normalIcon = globLeafletMap.L.icon({
      iconUrl: normalIcon_img, // 图片路径
      iconSize: [getFontSize(65), getFontSize(80)], // 图片尺寸 [宽度, 高度]
      iconAnchor: [getFontSize(65) / 2, getFontSize(80)], // 图标锚点 [x, y] (通常是底部中心)
      popupAnchor: [0, -80], // 弹出框锚点 [x, y]
    });

    const hoverIcon = globLeafletMap.L.icon({
      iconUrl: hoverIcon_img,
      iconSize: [getFontSize(65), getFontSize(80)],
      iconAnchor: [getFontSize(65) / 2, getFontSize(80)],
      popupAnchor: [0, -80],
    });

    const markerBG = globLeafletMap.L.marker([obj.latLng.lat, obj.latLng.lng], {
      icon: normalIcon,
      alt: obj.alt,
    }).addTo(globLeafletMap.map);

    const logoIcon = globLeafletMap.L.icon({
      iconUrl: obj.icon, // 图片路径
      iconSize: [getFontSize(36), getFontSize(36)],
      iconAnchor: [getFontSize(36) / 2, getFontSize(68)],
      popupAnchor: [0, -80],
    });

    const markerLogo = globLeafletMap.L.marker([obj.latLng.lat, obj.latLng.lng], {
      icon: logoIcon,
      alt: obj.alt,
    }).addTo(globLeafletMap.map);

    markerList.push(markerBG, markerLogo);
    obj.markerCollect.markerBG = markerBG;
    obj.markerCollect.markerLogo = markerLogo;
    // 鼠标悬停事件 - 切换图片
    markerBG.on("mouseover", function () {
      this.setIcon(hoverIcon);
    });

    markerLogo.on("mouseover", function () {
      markerBG.setIcon(hoverIcon);
    });

    // 鼠标离开事件 - 恢复图片
    markerBG.on("mouseout", function () {
      this.setIcon(normalIcon);
    });

    markerLogo.on("click", function (e) {
      // 点击事件
      const alt = e.target.options.alt;
      console.log(e.target.options.alt);
      findMainBodyDistributionList(alt);
    });

    markerBG.on("click", function (e) {
      // 点击事件
      const alt = e.target.options.alt;
      console.log(e.target.options.alt);
      findMainBodyDistributionList(alt);
    });

    markerBG.on("contextmenu", function (e) {
      // 右键点击
      e.originalEvent.preventDefault(); // 阻止浏览器默认右键菜单
    });
  });
};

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
  const resultt = mainBodyDistributionList.filter((obj) => {
    return obj.alt === alt;
  });

  if (resultt.length) {
    console.log(resultt[0]);
    emits("clickMarker", resultt[0]);
  }
};

// 设置 video
const setVideoURLFn = (videoURL) => {
  if (videoURL && videoURL.length && Array.isArray(videoURL)) {
    emits("setVideoURL", videoURL)
  }
}
</script>
<template>
    <div class="indicatorRight">
        <!--主体分布-->
        <div class="mainBodyDistribution" :class="[{ close: !openMainBodyDistributionContent }]">
            <div class="header">
                <div class="leftBox">
                    <div class="icon"></div>
                    <div class="title">主体分布</div>
                </div>
                <div class="rightBox">
                    <div class="button no-select" @click="mainBodyDistributionSelectAll">显示</div>
                    <div class="icon">/</div>
                    <!-- <div class="button no-select" @click="mainBodyDistributionInvertSelection">反选</div> -->
                    <div class="button no-select" @click="mainBodyDistributionHideAll">隐藏</div>
                    <el-icon class="iconButton" :class="[{ close: !openMainBodyDistributionContent }]"
                             @click="openMainBodyDistributionContent = !openMainBodyDistributionContent"
                             :size="getFontSize(14)">
                        <ArrowDownBold/>
                    </el-icon>
                </div>
            </div>
            <div class="content thin-scrollbar" :class="{ close: !openMainBodyDistributionContent }">
                <div class="row" :class="[{ checked: item.checked }]" v-for="item in mainBodyDistributionList"
                     @click="rowFn(item)">
                    <!-- @mouseenter="highlightIcon(item.recordId)" -->
                    <!-- @mouseleave="unhighlightIcon(item.recordId)" -->
                    <el-image class="img" :src="item.icon" alt="" fit="contain">
                        <!--                        <template #error>-->
                        <!--                            <el-image class="img" :src="img_url" alt=""></el-image>-->
                        <!--                        </template>-->
                        <template #placeholder> ' '</template>
                    </el-image>
                    <div :title="item.txt" class="txt">{{ item.txt }}</div>
                </div>
            </div>
        </div>
        <!--片区分布-->
        <div class="regionalDistribution" :class="[{ close: !openRegionalDistribution }]">
            <div class="header">
                <div class="leftBox">
                    <div class="icon"></div>
                    <div class="title">片区分布</div>
                </div>
                <div class="rightBox">
                    <el-icon class="iconButton" :class="[{ close: !openRegionalDistribution }]"
                             @click.stop="openRegionalDistribution = !openRegionalDistribution" :size="getFontSize(14)">
                        <ArrowDownBold/>
                    </el-icon>
                </div>
            </div>
            <div class="content thin-scrollbar" :class="[{ close: !openRegionalDistribution }]">
                <div class="row" :class="[{ checked: item.checked }]" v-for="item in regionalDistributionList"
                     @click="regionalRowFn(item)">
                    <img class="img" :src="item.icon" alt=""/>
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
      // padding-top: 7px;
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
        background: linear-gradient(90deg, rgba(44, 171, 241, 0) 0%, rgba(35, 98, 237, 0.2) 49%, rgba(44, 171, 241, 0) 100%);
        border-radius: 0px 0px 0px 0px;
        border: 1px solid;
        border-image: linear-gradient(90deg, rgba(35, 98, 237, 0), rgba(44, 171, 241, 1), rgba(35, 98, 237, 0)) 1 1;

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

  > .regionalDistribution {
    margin-top: 4px;
    background: rgba(0, 9, 28, 0.5);
    border-radius: 2px 2px 2px 2px;
    border: 1px solid #2768f9;
    max-height: 180px;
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
      max-height: calc(170px - 20px);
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
        margin: 2px 0 2px 0;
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
        background: linear-gradient(90deg, rgba(44, 171, 241, 0) 0%, rgba(35, 98, 237, 0.2) 49%, rgba(44, 171, 241, 0) 100%);
        border-radius: 0px 0px 0px 0px;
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
          text-shadow: 0 0 4px #1b66fb;
        }
      }
    }
  }

  > .mainBodyDistribution.close,
  .regionalDistribution.close {
    max-height: 43px;
  }
}
</style>
