import {shallowRef} from "vue";
import {mars3dDefaultConfig} from "../config.js";
import fence from "@/assets/images/largeScreen/leafletMapIcon/fence-top.png";
import {cloneDeep} from "lodash-es";

export const derongmaMapObj = {
  mapInstance: null
}

export function useMars3dMap(options, isAddDerongmaLayer = true) {
  const mapInstance = shallowRef(null);
  let allTownLayer = null;

  provide(options?.provideMapName ?? "mars3dMapInstance", mapInstance);

  function initMap3D() {
    const config = cloneDeep(mars3dDefaultConfig);
    if (options.center) {
      config.scene.center = options.center;
    }
    if (options.cameraController) {
      config.scene.cameraController = {
        ...config.scene.cameraController,
        ...options.cameraController
      };
    }

    config.scene.defaultRightClickMenu = false;
    config.control.contextmenu = false;
    let map = new mars3d.Map(options.id, config);

    derongmaMapObj.mapInstance = window.derongmaMapInstance = map;
    // 天空背景
    map.scene.skyBox = new Cesium.SkyBox({
      sources: {
        positiveX: "/map-data-layer/skyBox/px.png",
        negativeX: "/map-data-layer/skyBox/nx.png",
        positiveY: "/map-data-layer/skyBox/py.png",
        negativeY: "/map-data-layer/skyBox/ny.png",
        positiveZ: "/map-data-layer/skyBox/pz.png",
        negativeZ: "/map-data-layer/skyBox/nz.png",
      },
    });

    mapInstance.value = map;
  }

  /**
   * 添加2m基础底图
   */
  const addBaseLayer = () => {
    const tileLayer = new mars3d.layer.XyzLayer({
      url: "https://gisshiqu.shiqusz.cn/tiles/2m_tiles/{z}/{x}/{y}.png",
      minimumLevel: 8,
      maximumLevel: 16,
      rectangle: {xmin: 96.410097, xmax: 99.826435, ymin: 32.161974, ymax: 34.621245},
      // opacity: 0.7,
      // center: { lat: 22.43392, lng: 113.23887, alt: 8157553, heading: 354, pitch: -82 },
      errorTileUrl: "/img/empty.png",
      // flyTo: true,
    });

    // mapInstance.value.addLayer(tileLayer);

    const tileLayer2 = new mars3d.layer.XyzLayer({
      url: "https://gisshiqu.shiqusz.cn/tiles/derongma/{z}/{x}/{y}.png",
      minimumLevel: 14,
      maximumLevel: 19,
      rectangle: {xmin: 97.91315307383803, xmax: 97.97928269835172, ymin: 32.9846278366186, ymax: 33.05193834728431},
      // opacity: 0.7,
      // center: { lat: 22.43392, lng: 113.23887, alt: 8157553, heading: 354, pitch: -82 },
      errorTileUrl: "/img/empty.png",
      // flyTo: true,
    });

    mapInstance.value.addLayer(tileLayer2);
  };

  /**
   * 添加县界边界矢量
   */
  const addBoundaryLayer = () => {
    // 2. 上层：正常面 + 窄边框
    const mainLayer = new mars3d.layer.GeoJsonLayer({
      zIndex: 1,
      url: "/json/shiqu.geojson",
      onCreateGraphic: function (options) {
        const points = options.positions; // 坐标
        const attr = options.attr; // 属性信息
        mars3d.PolyUtil.computeSurfaceLine({
          scene: mapInstance.value.scene,
          positions: points,
          has3dtiles: false,
          splitNum: 300,
        }).then((result) => {
          const graphic = new mars3d.graphic.WallPrimitive({
            positions: result.positions,
            style: {
              addHeight: -15000,
              diffHeight: 15000, // 墙高
              materialType: mars3d.MaterialType.Image2,
              materialOptions: {
                image: fence,
                color: "#1669f7",
              },
            },
            attr,
          });
          mainLayer.addGraphic(graphic);
        });
      },
    });

    mapInstance.value.addLayer(mainLayer);

    const maskLayer = new mars3d.layer.GeoJsonLayer({
      url: "/json/shiqu.geojson",
      mask: true, // 标识为遮罩层【重点参数】
      symbol: {
        styleOptions: {
          fill: true,
          color: "rgb(2,26,79)",
          opacity: 0.6,
          outline: true,
          outlineColor: "#e9e9e9ff",
          outlineWidth: 8,
          outlineOpacity: 0.8,
          arcType: Cesium.ArcType.GEODESIC,
          global: true, // 是否全球遮罩，false时为中国区域
          clampToGround: true,
        },
      },
      // flyTo: true
    });
    mapInstance.value.addLayer(maskLayer);
  };

  /**
   * 添加乡镇边界矢量
   */
  const addTownLayer = async () => {
    allTownLayer = new mars3d.layer.GraphicLayer({zIndex: 10, name: "townLayer"});

    mapInstance.value.addLayer(allTownLayer);
    const geojson = await mars3d.Util.fetchJson("/json/shiqu_town.geojson");
    mars3d.Util.geoJsonToGraphics(geojson, {
      type: "polygon",
      style: {
        clampToGround: true,
        fill: true,
        outline: true,
        outlineColor: "#fff", // 乡镇边框颜色
        outlineWidth: 2,
        materialOptions: {
          // 默认填充透明材质
          color: "#005DBA",
          opacity: 0.3,
        },
        highlight: {
          // 鼠标悬浮选中乡镇时高亮的样式
          materialOptions: {
            color: "transparent",
          },
        }
      },
    }).forEach((g) => {
      allTownLayer.addGraphic(g);

      // ===== 计算多边形质心（面内中心） =====
      let positions = g.positions || g._positions
      let {pixelOffsetX, pixelOffsetY} = g.attr || {}

      const centroidLngLat = getPolygonCentroid(positions)
      const center = Cesium.Cartesian3.fromDegrees(centroidLngLat[0], centroidLngLat[1])
      let pixelOffset = (pixelOffsetX == null && pixelOffsetY == null) ? null : new Cesium.Cartesian2(pixelOffsetX || 0, pixelOffsetY || 0)
      // ===== 单独添加标签 =====
      const labelGraphic = new mars3d.graphic.LabelEntity({
        position: center,
        style: {
          text: g.attr.township_name,
          font_size: 12,
          font_weight: 800,
          color: "#fff",
          outline: true,
          outlineColor: "#000",
          outlineWidth: 5,
          clampToGround: true,
          distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 800000),
          // 👇 往下微调（正值 = 向下）
          pixelOffset: pixelOffset
        },
        allowDrillPick: true,
      })

      allTownLayer.addGraphic(labelGraphic)
    });
  };

  function getPolygonCentroid(points) {
    let area = 0
    let x = 0
    let y = 0

    const len = points.length
    for (let i = 0; i < len; i++) {
      const [x1, y1] = points[i]
      const [x2, y2] = points[(i + 1) % len]

      const f = x1 * y2 - x2 * y1
      area += f
      x += (x1 + x2) * f
      y += (y1 + y2) * f
    }

    area *= 0.5
    if (area === 0) return points[0]

    return [x / (6 * area), y / (6 * area)]
  }

  const initMapScene = async () => {
    //添加2米数据图层
    if (isAddDerongmaLayer) {
      addBaseLayer();
    }

    //添加县域及外遮罩
    addBoundaryLayer();

    //添加乡镇编辑
    if (!options.hiddenTownLayer) {
      addTownLayer();
    }
  };

  onMounted(() => {
    // 初始化地球
    initMap3D();

    initMapScene();
    // emit('onMapLoaded', { map });
  });

  onUnmounted(() => {
    // 在组件卸载时移除事件监听器，避免内存泄漏
    if (mapInstance.value) {
      mapInstance.value.destroy();
      mapInstance.value = null;
    }
  });
}
