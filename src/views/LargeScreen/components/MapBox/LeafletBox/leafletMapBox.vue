<script>
export default {
  name: "leafletMapBox"
}
</script>

<script setup>
import L from "leaflet"
import "leaflet/dist/leaflet.css";
import shiquGeoJSON from "@/assets/json/shiqu.json";
// import map_data from "@/assets/json/map_data.json";
import {getMapZoom, getFontSize} from "@/utils/em.js";
import iconList from "@/views/LargeScreen/components/MapBox/LeafletBox/iconList/index.js";
import jsj from "@/assets/images/largeScreen/leafletMapIcon/金沙江产业带.png";
import globLeafletMap from "@/views/LargeScreen/components/MapBox/LeafletBox/utils/globLeafletMap.js";

const mapContainer = ref(null);
let map;

// 地图图层
let satelliteLayer = null
let baseLayer = null

// 初始化地图
const initMap = () => {
  if (!mapContainer.value) return

  const clientWidth = document.documentElement.clientWidth
  // 创建地图实例
  // 定义限制的边界范围 [西南角, 东北角]
  const southWest = L.latLng(30.39183032808816, 94.81201171875001);
  const northEast = L.latLng(37.30882309283712, 102.62353515625);
  const bounds = L.latLngBounds(southWest, northEast);
  map = L.map(mapContainer.value, {
    // 地图配置选项
    zoomControl: false,        // 显示缩放控件
    attributionControl: false, // 显示属性控件
    minZoom: clientWidth > 1920 ? 9 : 8,      // 最小缩放级别
    maxZoom: clientWidth > 1920 ? 11 : 9,     // 最大缩放级别
    maxBounds: bounds,
    maxBoundsViscosity: 1.0,// 边界粘性，1.0表示完全不能超出
    inertia: false           // 可选：禁用惯性滑动，让停止更干脆
  }).setView([33.30528168589947, 98.44848632812501], getMapZoom()) // 视口中心点

  //   放置在全局
  window.leafletMap = map;
  globLeafletMap.map = map;
  globLeafletMap.L = L;

  // 添加卫星图层
  satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    // attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    attribution: '',
    maxZoom: 18
  }).addTo(map)

  // 可选：添加普通地图图层作为备选
  // baseLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  //   attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  //   maxZoom: 18
  // })

  // 添加图层控制
  const baseLayers = {
    "卫星地图": satelliteLayer,
    // "街道地图": baseLayer
  }

  L.control.layers(baseLayers).addTo(map)

  // 绑定地图事件
  map.on('click', onMapClick);
  // 使用 geoJson 绘制乡镇边界和色块
  geoJSONFn()
  // 标记点
  // addMaker()
  // 产业带
  // createScalableMarker()
  // map_data.features[0].geometry.geometry.coordinates[0].forEach((arr, index) => {
  //   map_data.features[0].geometry.geometry.coordinates[0][index] = arr.reverse()
  // })
  // drawPolygon(map_data.features[0].geometry.geometry.coordinates[0]);
}

const onMapClick = (e) => {
  console.log(e)
}

onMounted(() => {
  initMap()
})

// 添加 geoJSON
const geoJSONFn = () => {
  // 处理每个乡镇
  shiquGeoJSON.features?.forEach((feature) => {
    const name = feature.properties.name;
    const geometry = feature.geometry;

    //   创建图层
    const getJsonLayer = L.geoJSON(geometry, {
      style: {
        fillColor: getFillColor(name),
        fillOpacity: 1,
        color: "#fff",
        weight: 1.5,
        opacity: 0.6,
        className: "township-MultiPolygon",
        interactive: true
      },
      onEachFeature: function (feature, layer) {
        layer.bindTooltip(name, {
          permanent: true,
          direction: "center",
          className: "township-label"
        })

        // 添加点击事件
        layer.on("click", function () {
          console.log(feature)
          console.log(name)
        })
      }
    }).addTo(map);
  })
}

// 要些色块的 fillColor 需要指定
const getFillColor = (name) => {
  const _name = String(name).trim()

  // ，黄 #9B68092、红#E12525、紫#A61AF1、蓝#0032E5、绿#16C406   20%
  if (_name === '正科乡') {
    return "rgba(22,196,6,0.5)"
  }

  if (_name === "德荣马乡") {
    return "rgba(225,37,37,0.5)"
  }

  if (_name === "色须镇") {
    return "rgba(155,104,9,0.5)"
  }

  if (_name === "蒙宜乡") {
    return "rgba(166,26,241,0.5)"
  }

  if (_name === "长沙干马乡") {
    return "rgba(0,50,229,0.5)"
  }

  return "rgba(0,93,186,0.23)"
}

const addMaker = () => {
  iconList.forEach(obj => {
    const normalIcon = L.icon({
      iconUrl: obj.normalIcon,  // 图片路径
      iconSize: [getFontSize(65), getFontSize(80)],                 // 图片尺寸 [宽度, 高度]
      iconAnchor: [getFontSize(65) / 2, getFontSize(80)],               // 图标锚点 [x, y] (通常是底部中心)
      popupAnchor: [0, -80]               // 弹出框锚点 [x, y]
    })

    const hoverIcon = L.icon({
      iconUrl: obj.hoverIcon,
      iconSize: [getFontSize(65), getFontSize(80)],                 // 图片尺寸 [宽度, 高度]
      iconAnchor: [getFontSize(65) / 2, getFontSize(80)],               // 图标锚点 [x, y] (通常是底部中心)
      popupAnchor: [0, -80]               // 弹出框锚点 [x, y]
    });

    const markerBG = L.marker([obj.latLng.lat, obj.latLng.lng], {
      icon: normalIcon,
      alt: obj.data.alt
    }).addTo(map);

    const logoIcon = L.icon({
      iconUrl: obj.icon,  // 图片路径
      iconSize: [getFontSize(36), getFontSize(36)],                 // 图片尺寸 [宽度, 高度]
      iconAnchor: [getFontSize(36) / 2, getFontSize(68)],               // 图标锚点 [x, y] (通常是底部中心)
      popupAnchor: [0, -80]               // 弹出框锚点 [x, y]
    })

    const markerLogo = L.marker([obj.latLng.lat, obj.latLng.lng], {
      icon: logoIcon,
      alt: obj.data.alt
    }).addTo(map);

    // 鼠标悬停事件 - 切换图片
    markerBG.on('mouseover', function () {
      this.setIcon(hoverIcon);
    });

    markerLogo.on('mouseover', function () {
      markerBG.setIcon(hoverIcon);
    });

    // 鼠标离开事件 - 恢复图片
    markerBG.on('mouseout', function () {
      this.setIcon(normalIcon);
    });

    markerLogo.on('mouseout', function () {
      markerBG.setIcon(normalIcon);
    });

    markerLogo.on('click', function (e) {
      // 点击事件
      console.log(e.target.options.alt)
    });

    markerBG.on('click', function (e) {
      // 点击事件
      console.log(e.target.options.alt)
    });

    markerBG.on('contextmenu', function (e) {
      // 右键点击
      e.originalEvent.preventDefault(); // 阻止浏览器默认右键菜单
    });
  })
}

// 根据缩放级别动态调整不同宽高比的图标大小
function createScalableMarker(latlng = [33.0178760185549, 97.54211425781251], imageData = {
  baseWidth: 279,
  baseHeight: 134,
  normal: jsj
}) {
  const initZoom = getMapZoom(); // 初始的 zoom
  const getIcon = (zoomLevel) => {
    const baseWidth = imageData.baseWidth;
    const baseHeight = imageData.baseHeight;
    const aspectRatio = baseWidth / baseHeight; // 宽高比

    const poor = zoomLevel - initZoom;
    let width = baseWidth;
    let height = width / aspectRatio;
    if (poor > 0) {
      width = baseWidth * poor * 2;
      height = width / aspectRatio;
    } else if (poor < 0) {
      const scale = Math.abs(poor * 2);
      width = baseWidth / scale;
      height = width / aspectRatio;
    }

    return L.divIcon({
      html: `<img src="${imageData.normal}" width="${width}" height="${height}">`,
      className: 'scalable-marker',
      iconSize: [width, height],
      iconAnchor: [0, 0]
    });
  };

  const marker = L.marker(latlng, {
    icon: getIcon(map.getZoom())
  }).addTo(map);

  // 监听地图缩放事件
  map.on('zoomend', function () {
    const newZoom = map.getZoom();
    marker.setIcon(getIcon(newZoom));
  });
  return marker;
}

// 绘制产业带
function drawPolygon(latlngs, options = {}) {
  return L.polygon(latlngs, {
    fillColor: options.fillColor || '#3388ff',
    fillOpacity: options.fillOpacity || 0.3,
    color: options.color || '#3388ff',
    weight: options.weight || 2,
    opacity: options.opacity || 0.8
  }).addTo(map);

}
</script>
<template>
    <div class="map-container">
        <div id="map" ref="mapContainer"></div>
    </div>
</template>


<style lang="less" scoped>
.map-container {
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  z-index: 0;

  #map {
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.2);

    :deep(.township-label ) {
      font-size: 12px;
      font-weight: bold;
      color: #EBF8FF;
      padding: 0;
      border: none;
      background-color: transparent !important;
      box-shadow: none;
    }
  }
}
</style>
