import {nextTick, onMounted, ref} from "vue";
import {useLayerGroup} from "./useLayerGroup3D.js";
import {usePopupState} from "./usePopupState3D.js";

import normalIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/normalIcon.png";
import hoverIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/hoverIcon.png";

// 是德容马园区
const isDerongmaYuanqu = function (txt, fnName) {
  if (String(txt).includes('德荣马')) {
    return `<span style="cursor: pointer;position: absolute;bottom: 15px;right: 20px;padding: 2px 6px 2px 6px;background: #08C261;border-radius: 3px 3px 3px 3px;margin-right: 10px" onclick="${fnName}()">德荣马园区</span>`
  }

  return ''
}

// 园区类型
const createParkType = (park_type) => {
  if (park_type) {
    return `<span style="cursor: pointer;bottom: 16px;right: 30px;padding: 1px 8px 1px 8px;background: #1A66FF;border-radius: 3px 3px 3px 3px;margin-right: 10px">${park_type}</span>`
  }
  return ''
}

export function useGrassModule() {
  // 创建图层组，自动根据组件的挂载状态同步图层的挂载状态
  const layerGroup = useLayerGroup();
  const popupState = usePopupState();

  const mapInstance = inject("mars3dMapInstance");

  const yieldDataRef = ref(null);

  let distributionLayer = null;
  let animationLayer = null;
  let additionalLayer = null;

  /**
   * 绑定图层弹窗事件处理函数
   * 该函数用于为主分布图层绑定popup弹窗，根据点击事件显示不同的信息
   * @function bindLayerPopup
   * @returns {void}
   */
  const bindLayerPopup = (clickRightIcon, setVideoURLFn) => {
    // 绑定popup弹窗事件
    distributionLayer.bindPopup(
      // function (event) {
      //   // 检查是否存在多个重叠的图形对象
      //   if (event.graphics?.length > 1) {
      //     // 当存在坐标完全相同的图标点时，提示用户点击了重叠图标并显示对象数量
      //     return `您单击了重叠图标，该区域有${event.graphics.length}个对象`;
      //   }

      //   // 获取单个图形对象的属性信息
      //   const attr = event.graphic.attr || {};

      //   // 使用模板HTML生成弹窗内容，包含标题和描述信息
      //   return mars3d.Util.getTemplateHtml({ title: attr.name, template: "<div>{description}</div>", attr });
      // },
      // { useGraphicPostion: true, maxWidth: 300 } // 使用图形位置作为弹窗显示位置
      function (event) {
        // 获取单个图形对象的属性信息
        const attr = event.graphic.attr || {};
        if (attr.video_url && attr.video_url.length && setVideoURLFn) {
          setVideoURLFn(attr.video_url)
        }
        const imgWidth = attr.width - 30;
        // <div class="data-label-extra">
        //   <span class="green">饲草种植</span>
        //   <span class="blue">牦牛养殖</span>
        // </div>

        const fnName = `_cache_getTemplateHtml_${new Date().getTime()}`;

        window[fnName] = function () {
          clickRightIcon(2);
        }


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
                       
                          <div class="data-li data-textarea ${String(attr.title).includes('德荣马') ? 'isDerongmaYuanqu' : ''}">
                             <div class="data-li">
                              <img class="data-img cover_image" src="{img}"/>
                              <div class="data-value"><span class="label-num">{area}</span>
                              </div>
                          </div>
                          <div class="data-li">
                              <div class="data-row w_100">
                                <div>综合性园区 </div>
                                <div class="data-label-extra">
                                 ${createParkType(attr.park_type)}
                                </div>
                              </div>
                          </div>
                              <p>{description}</p>
                          </div>
                                ${isDerongmaYuanqu(attr.title, fnName)}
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
  const addDistribution = async (data, clickRightIcon, setVideoURLFn) => {
    // 创建新的图形图层并添加到图层组中
    distributionLayer = new mars3d.layer.GraphicLayer({});
    layerGroup.addLayer(distributionLayer);

    //动画图层
    // animationLayer = new mars3d.layer.GraphicLayer({});
    // layerGroup.addLayer(animationLayer);

    // 绑定图层弹窗事件
    bindLayerPopup(clickRightIcon, setVideoURLFn);

    // 遍历主要分布数据列表，为每个项目创建标记点
    data.forEach((item) => {
      const position = new mars3d.LngLatPoint(item.latLng.lng, item.latLng.lat);
      const attr = {
        recordId: item.recordId,
        description: item.description,
        title: item.subject_name,
        park_type: item.park_type,
        img: item.cover_image,
        jump_url: item.jump_url,
        video_url: item.video_url,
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

      // 创建标记点图形对象
      const graphic2 = new mars3d.graphic.BillboardEntity({
        // 设置标记点位置
        position,
        // 配置标记点样式
        style: {
          distanceDisplayCondition: false,
          // distanceDisplayCondition_far: 100000,
          distanceDisplayCondition_near: 60000,
          image: item.icon, // 默认显示图标
          width: 72,   // 宽度像素
          height: 72,  // 高度像素
          scale: 0.5, // 图标缩放比例
          pixelOffsetY: -30,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER, // 水平居中对齐
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM, // 垂直底部对齐
          clampToGround: true, // 贴地显示
          highlight: {},
        },
        // 设置附加属性，用于弹窗显示和其他业务逻辑
        attr,
      });

      // 圆形动态扩散图
      // const cicle = new mars3d.graphic.CirclePrimitive({
      //   position,
      //   style: {
      //     distanceDisplayCondition: false,
      //     // distanceDisplayCondition_far: 100000,
      //     distanceDisplayCondition_near: 60000,
      //     radius: 4000,
      //     materialType: mars3d.MaterialType.CircleWave,
      //     materialOptions: {
      //       color: "rgba(0,255,255,0.6)",
      //       count: 2,
      //       speed: 20,
      //     },
      //   },
      //   // 设置附加属性，用于弹窗显示和其他业务逻辑
      //   attr,
      // });

      // 将标记点添加到图层中
      // distributionLayer.addGraphic(cicle);
      distributionLayer.addGraphic(graphic2);
      distributionLayer.addGraphic(graphic1); //在最后，否则高亮出问题
      popupState.addEntity(graphic1);
      popupState.addEntity(graphic2);
      // popupState.addEntity(cicle);

      //解决中间图标鼠标悬浮高亮同步到背景图标的问题
      graphic2.on("highlightOpen", (event) => {
        graphic1.openHighlight();
      });
      graphic2.on("highlightClose", (event) => {
        graphic1.closeHighlight();
      });
    });
  };


  /**
   * 高亮显示指定ID的图标
   * @param {string|number} id - 要高亮显示的实体recordId
   * @returns {void}
   */
  const highlightIcon = (id) => {
    // 根据recordId属性获取对应的图形实体
    const entities = distributionLayer.getGraphicsByAttr(id, "recordId");
    // 开启实体的高亮显示效果
    entities.forEach((item) => {
      // debugger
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
    const entities = distributionLayer.getGraphicsByAttr(id, "recordId");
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
    // 获取指定ID的图层实体对象
    const entities = distributionLayer.getGraphicsByAttr(id, "recordId");
    // 切换实体的显示状态
    entities.forEach((entity) => {
      entity.show = !entity.show;
    });
  };

  // 图层元素隐藏
   const toggleIconHide= (id) => {
    // 获取指定ID的图层实体对象
    const entities = distributionLayer.getGraphicsByAttr(id, "recordId");
    // 切换实体的显示状态
    entities.forEach((entity) => {
      entity.show =  false;
    });
  };

  const addYieldPopup = (data) => {
    yieldDataRef.value = data;
    const townLayer = mapInstance.value.getLayerByAttr("townLayer", "name");

    townLayer.bindPopup(
      function (event) {
        // 获取单个图形对象的属性信息
        // 根据data动态获取信息
        const info = data.find((item) => item.township_name === event.graphic.attr["township_name"]);
        const attr = {
          ...info,
          title: event.graphic.attr["township_name"],
          area: info?.grass_planting_area,
          base_yield: info?.annual_yield,
        };

        // 使用模板HTML生成弹窗内容，包含标题和描述信息
        return mars3d.Util.getTemplateHtml({
          // title: attr.name,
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

  const initMapScene = async () => {
  };

  onMounted(() => {
    initMapScene();
  });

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

  return {
    addDistribution,
    addYieldPopup,
    toggleIconShow,
    toggleIconHide,
    highlightIcon,
    unhighlightIcon,
  };
}
