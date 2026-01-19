import {useLayerGroup} from "./useLayerGroup3D.js";
import {usePopupState} from "./usePopupState3D.js";

import normalIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/normalIcon.png";
import hoverIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/hoverIcon.png";
import jsj from "@/assets/images/largeScreen/leafletMapIcon/金沙江产业带.png";
import zkx from "@/assets/images/largeScreen/leafletMapIcon/扎卡西产业带.png";
import redflag from "@/assets/images/largeScreen/leafletMapIcon/markers/redflag.png";
import {nextTick} from "vue";

// 园区类型
const createParkType = (park_type) => {
  if (park_type) {
    return `<span style="cursor: pointer;bottom: 16px;right: 30px;padding: 1px 8px 1px 8px;background: #1A66FF;border-radius: 3px 3px 3px 3px;margin-right: 10px">${park_type}</span>`
  }
  return ''
}

export function useOverviewModule() {
  // 创建图层组，自动根据组件的挂载状态同步图层的挂载状态
  const layerGroup = useLayerGroup();
  const popupState = usePopupState();

  const mapInstance = inject("mars3dMapInstance");
  const yieldDataRef = ref(null);

  let mainAreaLayer = null;
  let mainDistributionLayer = null;

  const addMainArea = async () => {
    const resp = await fetch("/json/shiqu_town.geojson");
    const townGeojson = await resp.json();
    const mainArea = [
      {
        name: "一中心",
        type: "billboard",
        point: {lat: 33.070515, lng: 97.972295, alt: 0},
        target: redflag,
        style: {
          color: "red",
        },
      },
      {
        name: "两带",
        type: "image",
        rectangle: {xmin: 97.476255, xmax: 98.370999, ymin: 32.982116, ymax: 33.264437},
        target: zkx,
      },
      {
        name: "两带",
        type: "image",
        rectangle: {xmin: 97.532354, xmax: 98.321659, ymin: 33.053883, ymax: 32.392233},
        target: jsj,
      },
      {
        name: "三区",
        type: "highlight",
        target: "长沙干马乡",
        style: {
          color: "#071fffff",
        },
      },
      {
        name: "四基地",
        type: "highlight",
        target: "色须镇",
        style: {
          color: "#ffa100",
        },
      },
      {
        name: "四基地",
        type: "highlight",
        target: "德荣马乡",
        style: {
          color: "red",
        },
      },
      {
        name: "四基地",
        type: "highlight",
        target: "蒙宜乡",
        style: {
          color: "#8d00fa",
        },
      },
      {
        name: "四基地",
        type: "highlight",
        target: "正科乡",
        style: {
          color: "#17c100",
        },
      },
    ];

    mainAreaLayer = new mars3d.layer.GraphicLayer({zIndex: 12, clampToGround: true, allowDrillPick: true});
    layerGroup.addLayer(mainAreaLayer);

    mainArea.forEach((item) => {
      const attr = {name: item.name};
      if (item.type === "billboard") {
        const graphic = new mars3d.graphic.BillboardEntity({
          position: new mars3d.LngLatPoint(item.point.lng, item.point.lat),
          style: {
            // 距离显示条件
            distanceDisplayCondition: true,
            // distanceDisplayCondition_far: 100000,
            distanceDisplayCondition_near: 60000,
            image: item.target,
            scale: 1,
            horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
            verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          },
          attr,
        });
        mainAreaLayer.addGraphic(graphic);
      } else if (item.type === "highlight") {
        const feature = townGeojson.features.find((feature) => feature.properties["township_name"] == item.target);
        if (feature) {
          const graphic = new mars3d.graphic.PolygonEntity({
            positions: feature.geometry.coordinates[0],
            style: {
              // 距离显示条件
              distanceDisplayCondition: true,
              // distanceDisplayCondition_far: 100000,
              distanceDisplayCondition_near: 120000,
              fill: true, // 不填充
              outline: true,
              outlineColor: "#fff",
              outlineWidth: 4,
              materialType: mars3d.MaterialType.PolyGradient, // 重要参数，指定材质
              materialOptions: {
                color: item.style?.color,
                opacity: 1,
                alphaPower: 0.5,
              },
              clampToGround: true,
            },
            attr,
          });
          mainAreaLayer.addGraphic(graphic);
        }
      } else if (item.type === "image") {
        const bbox = item.rectangle;
        const polygon = [
          [bbox.xmin, bbox.ymin, 1000], // 左下
          [bbox.xmax, bbox.ymin, 1000], // 右下
          [bbox.xmax, bbox.ymax, 1000], // 右上
          [bbox.xmin, bbox.ymax, 1000], // 左上
        ];
        const graphic = new mars3d.graphic.PolygonEntity({
          positions: polygon,
          style: {
            // 距离显示条件
            distanceDisplayCondition: true,
            // distanceDisplayCondition_far: 100000,
            distanceDisplayCondition_near: 120000,
            outline: false,
            materialType: mars3d.MaterialType.Image2, // 重要参数，指定材质
            materialOptions: {
              image: item.target,
              noWhite: true,
            },
            clampToGround: false,
            zIndex: 10000,
          },
          attr,
        });
        mainAreaLayer.addGraphic(graphic);
      }
    });
  };

  /**
   * 绑定图层弹窗事件处理函数
   * 该函数用于为主分布图层绑定popup弹窗，根据点击事件显示不同的信息
   * @function bindLayerPopup
   * @returns {void}
   */
  const bindLayerPopup = (setVideoURLFn) => {
    // 绑定popup弹窗事件
    mainDistributionLayer.bindPopup(
      function (event) {
        // 获取单个图形对象的属性信息
        const attr = event.graphic.attr || {};

        if (setVideoURLFn && attr.video_url && attr.video_url.length) {
          setVideoURLFn(attr.video_url)
        }

        const imgWidth = attr.width ? attr.width - 30 + 'px' : 'auto';
        // <div class="data-label-extra">
        //   <span class="green">饲草种植</span>
        //   <span class="blue">牦牛养殖</span>
        // </div>
        // 使用模板HTML生成弹窗内容，包含标题和描述信息
        return mars3d.Util.getTemplateHtml({
          // title: attr.name,
          template: `<div class="marsTiltPanel-tl marsTiltPanel-tl-theme-blue" style="width: {width}px;">
          <div class="marsTiltPanel-tl-wrap">
              <div class="area">
                  <div class="arrow-lt"></div><div class="b-t"></div><div class="b-r"></div><div class="b-b"></div><div class="b-l"></div><div class="arrow-rb"></div>
                  <div class="label-wrap">
                      <span class="mars3d-popup-close-button mars3d-popup-color closeButton">×</span>
                      <div class="title" title="{title}">{title}</div>
                      <div class="label-content">
                       
                          <div class="data-li">
                              <div class="data-textarea nongmuzonglan">
                              
                             <div class="data-li">
                                  <img class="data-img cover_image" src="{cover_image}"/>
                                  <div class="data-value"><span class="label-num">{area}</span></div>
                            </div>
                           <div class="data-li">
                              <div class="data-row w_100">
                                <div>综合性园区 </div>
                                <div class="data-label-extra">
                                 ${createParkType(attr.park_type)}
                                </div>
                              </div>
                          </div>
                              <p style="text-indent: 2em;">
                                {description}
                              </p>
                              </div>
                          </div>
                  </div>
              </div>
              <div class="b-t-l"></div><div class="b-b-r"></div>
          </div>
      </div>`,
          attr,
        });
      },
      {
        template: false,
        useGraphicPostion: true,
        closeOnClick: false,
        offsetY: -20,
        offsetX: -10,
        horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
        verticalOrigin: Cesium.VerticalOrigin.TOP,
        hasZIndex: true,
      }
    );
  };

  /**
   * 添加主要分布图层
   *
   * 该函数用于获取主要分布数据并将其渲染为3D地图上的图标标记，
   * 包括创建图层、绑定弹窗事件以及为每个数据项创建标记点
   *
   * @returns {Promise<void>} 无返回值的异步函数
   */
  const addDistribution = async (data, setVideoURLFn) => {
    // 获取主要分布数据
    // const resp = await getMainDistribution();
    // mainDistributionList.value = resp.data;

    // debugger
    // 创建新的图形图层并添加到图层组中
    mainDistributionLayer = new mars3d.layer.GraphicLayer({});
    layerGroup.addLayer(mainDistributionLayer);

    // 绑定图层弹窗事件
    bindLayerPopup(setVideoURLFn);

    // 遍历主要分布数据列表，为每个项目创建标记点
    data.forEach((item) => {
      const position = new mars3d.LngLatPoint(item.latLng.lng, item.latLng.lat);
      const attr = {
        recordId: item.recordId,
        description: item.description,
        title: item.subject_name,
        cover_image: item.cover_image,
        park_type: item.park_type,
        video_url: item.video_url
      };
      // 创建标记点图形对象的背景图标
      const graphic1 = new mars3d.graphic.BillboardEntity({
        // 设置标记点位置
        position: position,
        // 配置标记点样式
        style: {
          distanceDisplayCondition: false,
          // distanceDisplayCondition_far: 100000,
          distanceDisplayCondition_near: 60000,
          image: normalIcon, // 默认显示图标
          scale: 0.5, // 图标缩放比例
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER, // 水平居中对齐
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM, // 垂直底部对齐
          clampToGround: true, // 贴地显示
          // label: { text: item.subject_name, pixelOffsetY: -100 },  // 标签配置（已注释）
          // 高亮时的样式配置
          highlight: {
            image: hoverIcon, // 高亮时显示的图片
          },
        },
        // 设置附加属性，用于弹窗显示和其他业务逻辑
        attr,
      });
      // 样式图标
      const graphic2 = new mars3d.graphic.BillboardEntity({
        // 设置标记点位置
        position: position,
        // 配置标记点样式
        style: {
          distanceDisplayCondition: false,
          // distanceDisplayCondition_far: 100000,
          distanceDisplayCondition_near: 60000,
          // pixelOffsetX: 30,
          pixelOffsetY: -30,
          image: item.icon, // 默认显示图标
          width: 72,   // 宽度像素
          height: 72,  // 高度像素
          scale: 0.5, // 图标缩放比例
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER, // 水平居中对齐
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM, // 垂直底部对齐
          clampToGround: true, // 贴地显示
        },
        highlight: {},
        // 设置附加属性，用于弹窗显示和其他业务逻辑
        attr,
      });

      //解决中间图标鼠标悬浮高亮同步到背景图标的问题
      graphic2.on("highlightOpen", (event) => {
        graphic1.openHighlight();
      });
      graphic2.on("highlightClose", (event) => {
        graphic1.closeHighlight();
      });

      // 圆形动态扩散图
      // const cicle = new mars3d.graphic.CirclePrimitive({
      //   position: position,
      //   style: {
      //     distanceDisplayCondition: false,
      //     // distanceDisplayCondition_far: 100000,
      //     distanceDisplayCondition_near: 60000,
      //     radius: 4000,
      //     materialType: mars3d.MaterialType.CircleWave,
      //     materialOptions: {
      //       color: "rgba(0, 255, 255, 1)",
      //       count: 2,
      //       speed: 20,
      //     },
      //   },
      //   attr,
      // });
      // mainDistributionLayer.addGraphic(cicle);
      // 将标记点添加到图层中
      mainDistributionLayer.addGraphic(graphic2);
      mainDistributionLayer.addGraphic(graphic1);

      // popupState.addEntity(cicle);
      popupState.addEntity(graphic1);
      popupState.addEntity(graphic2);
    });
  };

  /**
   * 高亮显示指定ID的图标
   * @param {string|number} id - 要高亮显示的实体recordId
   * @returns {void}
   */
  const highlightIcon = (id) => {
    // 根据recordId属性获取对应的图形实体
    const entities = mainDistributionLayer.getGraphicsByAttr(id, "recordId");
    // 开启实体的高亮显示效果
    entities.forEach((item) => {
      console.log(item.style.highlight);

      item.openHighlight();
    });
  };

  /**
   * 取消指定图标的高亮显示
   * @param {string|number} id - 要高亮显示的实体recordId
   * @returns {void}
   */
  const unhighlightIcon = (id) => {
    // 根据记录ID获取对应的图形实体
    const entities = mainDistributionLayer.getGraphicsByAttr(id, "recordId");
    // 关闭该实体的高亮效果
    entities.forEach((entity) => {
      // debugger
      entity.closeHighlight();
    });
  };

  /**
   * 切换图层元素的显示状态
   * @param {string|number} id - 要高亮显示的实体recordId
   * @returns {void}
   */
  const toggleIconShow = (id) => {
    if (!id) return;
    // 获取指定ID的图层实体对象
    const entities = mainDistributionLayer.getGraphicsByAttr(id, "recordId");

    // 切换实体的显示状态
    entities.forEach((entity) => {
      entity.show = !entity.show;
    });
  };

  // 图层元素隐藏
  const toggleIconHide = (id) => {
    if (!id) return;
    // 获取指定ID的图层实体对象
    const entities = mainDistributionLayer.getGraphicsByAttr(id, "recordId");

    // 切换实体的显示状态
    entities.forEach((entity) => {
      entity.show = false;
    });
  };

  const toggleMainArea = (name) => {
    // 根据recordId属性获取对应的图形实体
    const entities = mainAreaLayer.getGraphicsByAttr(name, "name");
    // 开启实体的高亮显示效果
    entities.forEach((item) => {
      item.show = !item.show;
    });
  };

  const addYieldPopup = (data) => {
    yieldDataRef.value = data;
    const townLayer = mapInstance.value.getLayerByAttr("townLayer", "name");

    townLayer.bindPopup(
      function (event) {
        // 获取单个图形对象的属性信息
        // 根据data动态获取信息
        const info = data.find((item) => item.township_name === event.graphic.attr["township_name"]) || {};
        const attr = {
          ...info,
          title: event.graphic.attr["township_name"]
        };

        // 使用模板HTML生成弹窗内容，包含标题和描述信息
        return mars3d.Util.getTemplateHtml({
          template: `<div class="marsTiltPanel-tl marsTiltPanel-tl-theme-blue">
          <div class="marsTiltPanel-tl-wrap">
              <div class="area width210">
                  <div class="arrow-lt"></div><div class="b-t"></div><div class="b-r"></div><div class="b-b"></div><div class="b-l"></div><div class="arrow-rb"></div>
                  <div class="label-wrap">
                      <div class="title">{title}</div>
                      <div class="label-content">
                          <div class="data-li">
                              <div class="data-label">草原面积(万亩)： </div>
                              <div class="data-value"><span class="label-num">{grassland_area}</span>
                              </div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">年产牧草(吨)： </div>
                              <div class="data-value"><span class="label-num">{annual_grass_yield}</span>
                              </div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">牦牛存栏(头)： </div>
                              <div class="data-value"><span class="label-num">{yak_stock_count}</span>
                              </div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">牦牛出栏(头)： </div>
                              <div class="data-value"><span class="label-num">{yak_slaughter_count}</span>
                              </div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">绵羊存栏(头)： </div>
                              <div class="data-value"><span class="label-num">{sheep_stock_head}</span>
                              </div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">绵羊出栏(头)： </div>
                              <div class="data-value"><span class="label-num">{sheep_slaughter_head}</span>
                          </div>
                  </div>
              </div>
              <div class="b-t-l"></div><div class="b-b-r"></div>
          </div>
      </div>`,
          attr,
        });
      },
      {
        template: false,
        offsetY: -20,
        offsetX: -10,
        horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
        verticalOrigin: Cesium.VerticalOrigin.TOP,
      }
    );
  };

  onMounted(() => {
    // 重新绑定弹窗
    if (yieldDataRef.value) {
      addYieldPopup(yieldDataRef.value);
    }
  });

  onUnmounted(() => {
    // 去除产量弹窗
    const townLayer = mapInstance.value.getLayerByAttr("townLayer", "name");
    if (townLayer) {
      townLayer.bindPopup(null);
      townLayer.closePopup();
    }
  });

  onActivated(() => {
    // 重新绑定弹窗
    if (yieldDataRef.value) {
      addYieldPopup(yieldDataRef.value);
    }
  });

  onDeactivated(() => {
    // 去除产量弹窗
    const townLayer = mapInstance.value.getLayerByAttr("townLayer", "name");
    if (townLayer) {
      townLayer.bindPopup(null);
    }
  });

  const initMapScene = async () => {
    nextTick(() => {
      // 添加片区分布
      addMainArea();
    });
  };

  onMounted(() => {
    // 初始化地图场景
    initMapScene();
  });

  return {
    addDistribution,
    toggleIconShow,
    toggleIconHide,
    highlightIcon,
    unhighlightIcon,
    addYieldPopup,
    toggleMainArea,
  };
}
