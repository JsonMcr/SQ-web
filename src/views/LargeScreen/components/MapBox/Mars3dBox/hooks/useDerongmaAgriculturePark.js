//德荣马园区
import {onMounted, watch} from "vue";
import {useLayerGroup} from "./useLayerGroup3D.js";
import {usePopupState} from "./usePopupState3D.js";
import {getDrmPlots, getDrmPlotsInfo, getDrmPlotsPlantInfo} from "@/api/LargeScreen/index.js";
import {dayjs} from "element-plus";
import blinkIconMapIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/alarm.gif";
import warnningIconMapIcon from "@/assets/images/largeScreen/leafletMapIcon/markers/warning.png";
import getTemplateFn from "@/views/LargeScreen/components/MapBox/Mars3dBox/utils/templateHtml/index.js";

export function useDerongmaAgriculturePark() {
  // 创建图层组，自动根据组件的挂载状态同步图层的挂载状态
  const layerGroup = useLayerGroup({injectMapName: "mars3dMapInstance_drm"});
  const popupState = usePopupState();

  let data = ref(null);

  const map = inject("mars3dMapInstance_drm");

  // 主体设备分布
  let distributionLayer = null;
  // 告警图标分布
  let warningLayer = null;
  // 地块图层
  let plotsLayer = null;
  // 地块简要信息图层
  let plotsInfoLayer = null;

  const _test_button_click = (attr) => {
    console.log(JSON.stringify(attr), "测试查看详情");
    data.value = new Date().getTime();
  };

  window._test_button_click = _test_button_click;

  const getPlotColor = (farmingStatus) => {
    if (!farmingStatus) return "#bfbfbf";
    if (farmingStatus == "202511180063") { // 待执行
      return "#FF9B47";
    } else if (farmingStatus == "202511180064") { // 执行中
      return "#2768F9";
    } else if (farmingStatus == '202511180065') { // 已完成
      return "#06B55E";
    }
    return "#fff";
  };

  // 添加地块
  const addPlotDistribution = async (data, callFn) => {
    // debugger;

    plotsLayer = new mars3d.layer.GraphicLayer({zIndex: 12, clampToGround: true});
    layerGroup.addLayer(plotsLayer);
    plotsInfoLayer = new mars3d.layer.GraphicLayer({zIndex: 12, clampToGround: true});
    layerGroup.addLayer(plotsInfoLayer);
    bindLayerPopup(callFn);

    data.forEach((plot) => {
      const feature = {
        geometry: JSON.parse(plot.geoJson),
        properties: plot,
        type: "Feature",
      };
      const farmingStatus = plot?.plotInfo?.farming_status_foreignkey_id || false;

      const baseColor = getPlotColor(farmingStatus);
      const graphic = mars3d.Util.geoJsonToGraphics(feature, {
        symbol: {
          type: "polygon",
          styleOptions: {
            clampToGround: true,
            fill: true,
            outline: true, //farmingStatus == "未知" ? false : true,
            outlineColor: baseColor,
            outlineWidth: 3,
            outlineOpacity: 0.8,
            materialType: mars3d.MaterialType.PolyGradient, // 重要参数，指定材质
            materialOptions: {
              color: getPlotColor(farmingStatus),
              opacity: 1,
              alphaPower: 0.2,
            },
            // label: {
            //   text: "{plotName}",
            //   font_size: 14,
            //   font_weight: 800,
            //   color: "#fff",
            //   distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 20000), // 按视距距离显示
            // },
          },
        },
      });
      plotsLayer.addGraphic(graphic);
    });

    plotsLayer.getGraphics().forEach((g) => {
      // 添加地块矢量
      const plotGraphic = g;
      // plotGraphic.openPopup();

      const attr = plotGraphic.attr;
      // 添加地块信息长显框
      let description = "";
      if (attr.plotInfo?.farming_status == "轮休中") {
        description = "轮休中";
      } else {
        description = `
          <div>品种：${attr.plotInfo?.variety_name || "-"}</div>
          <div>{phase}</div>
          <div>无人机喷药：${attr.plotInfo?.farming_status || '-'}</div>
          <div>{remark}</div>
      `;
      }

      const graphic = new mars3d.graphic.Popup({
        position: plotGraphic.centerPoint.toArray(),
        style: {
          html: `<div>
          <div style="font-size: 12px">{plotName}</div>
          <div  style="font-size: 10px">面积：{plot_area_mu}亩</div>
          <div  style="font-size: 10px">${description}</div>
         </div>`,
          // templateEmptyStr: ' - ',
          closeButton: false,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 10000), // 按视距距离显示
          pointerEvents: false,
        },
        attr: {
          name: plotGraphic.attr.name,
          plot_area_mu: plotGraphic.attr?.plotInfo?.plot_area_mu,
          ...attr,
        },
      });
      plotsInfoLayer.addGraphic(graphic);
    });
  };

  /**
   * 绑定图层弹窗事件处理函数
   * 该函数用于为主分布图层绑定popup弹窗，根据点击事件显示不同的信息
   * @function bindLayerPopup
   * @returns {void}
   */
  const bindLayerPopup = (callFn) => {
    // 绑定popup弹窗事件
    plotsLayer.bindPopup(
      function (event) {
        // 获取单个图形对象的属性信息
        const attr = {
          ...event.graphic.attr,
          plot_responsible_person: event.graphic.attr?.plotInfo?.plot_responsible_person,
          plot_area_mu: event.graphic.attr?.plotInfo?.plot_area_mu,
          soil_type: event.graphic.attr?.plotInfo?.soil_type,
          planting_duration_days: event.graphic.attr?.plotInfo?.planting_duration_days,
          planting_start_time: event.graphic.attr?.plotInfo?.planting_start_time ? dayjs(event.graphic.attr?.plotInfo?.planting_start_time).format("YYYY-MM-DD") : "-",
          current_crop_name: event.graphic.attr?.plotInfo?.current_crop_name,
          farming_status: event.graphic.attr?.plotInfo?.farming_status,
        };

        const fnName = `_cache_getTemplateHtml_${new Date().getTime()}`;
        window[fnName] = function () {
          callFn(attr?.plotInfo?.plot_name_foreignkey_id);
          // return _test_button_click(attr);
        };

        // 使用模板HTML生成弹窗内容，包含标题和描述信息
        return mars3d.Util.getTemplateHtml({
          // title: attr.name,
          template: `<div class="marsTiltPanel-tl marsTiltPanel-tl-theme-blue">
          <div class="marsTiltPanel-tl-wrap">
              <div class="area width320">
                  <div class="arrow-lt"></div><div class="b-t"></div><div class="b-r"></div><div class="b-b"></div><div class="b-l"></div><div class="arrow-rb"></div>
                  <div class="label-wrap">
                      <span class="mars3d-popup-close-button mars3d-popup-color closeButton">×</span>
                      <div class="title">地块编号{name}</div>
                      <div class="label-content">
                          <div class="data-li">
                              <div class="data-label">地块负责人： </div>
                              <div class="data-value" style="color: #4aecfaff">{plot_responsible_person}</div>
                          </div>
                          <div class="data-row">
                            <div class="data-li">
                                <div class="data-label">地块名称： </div>
                                <div class="data-value" style="color: #4aecfaff">{plotName}</div>
                            </div>
                            <div class="data-li">
                                <div class="data-label">地块面积： </div>
                                <div class="data-value" style="color: #4aecfaff">{plot_area_mu}亩</div>
                            </div>
                          </div>
                          <div class="data-row">
                            <div class="data-li">
                                <div class="data-label">土壤类型： </div>
                                <div class="data-value" style="color: #4aecfaff">{soil_type}</div>
                            </div>
                            <div class="data-li">
                                <div class="data-label">种植时长： </div>
                                <div class="data-value" style="color: #4aecfaff">{planting_duration_days}天</div>
                            </div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">种植开始时间： </div>
                              <div class="data-value" style="color: #4aecfaff">{planting_start_time}</div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">本茬作物： </div>
                              <div class="data-value" style="color: #4aecfaff">{current_crop_name}</div>
                          </div>
                          <div class="data-li">
<!--                              <button type="button" class="btn" style="float: right;" onclick="${fnName}()">查看详情</button>-->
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
        templateEmptyStr: "",
        // closeOnClick: false,
        // offsetY: -20,
        // offsetX: -10,
        horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
        verticalOrigin: Cesium.VerticalOrigin.TOP,
      }
    );
  };

  // 告警关闭的回调
  const _close_e_warning = (attr) => {
    console.log(JSON.stringify(attr), "测试查看详情");
    data.value = new Date().getTime();
  };

  window._close_e_warning = _close_e_warning;

  const addSoilWarningIcon = (item) => {
    // 过滤出土壤的字段 202511180102
    const threshold_list = item.threshold_list;

    threshold_list.forEach(obj => {
      const {name, current_number, max_number} = obj;
      if (current_number >= max_number) {
        const graphic = new mars3d.graphic.DivGif({
          position: new mars3d.LngLatPoint(item.device_location.lng, item.device_location.lat),
          style: {
            // 距离显示条件
            distanceDisplayCondition: true,
            distanceDisplayCondition_far: 10000,
            distanceDisplayCondition_near: 1000,
            image: blinkIconMapIcon,
            offsetX: -30,
            width: 60,
            height: 60,
          },
          attr: item,
          popup: function (event) {
            const attr = event.graphic.attr;

            const fnName = `_cache_getTemplateHtml_${new Date().getTime()}`;

            window[fnName] = function () {
              event.graphic.closePopup(); //关闭弹窗
              event.graphic.destroy(); //没有删除警报灯
              delete window[fnName];
            }

            const popupAttr = {
              title: name,
              manager_name: attr.manager_name,
              content: name + "超标:" + current_number,
              updatedTime: attr.updatedTime
            }
            // 使用模板HTML生成弹窗内容，包含标题和描述信息
            return mars3d.Util.getTemplateHtml(
              {
                // title: attr.name,
                template: `<div class="marsTiltPanel-tl marsTiltPanel-tl-theme-orange">
          <div class="marsTiltPanel-tl-wrap">
              <div class="area" style="width: 300px;">
                  <div class="arrow-lt"></div><div class="b-t"></div><div class="b-r"></div><div class="b-b"></div><div class="b-l"></div><div class="arrow-rb"></div>
                  <div class="label-wrap">
                      <img src=${warnningIconMapIcon} draggable="false" style="position: absolute;top: -34px;left: -37px;z-index: 20;;">
                      <span class="mars3d-popup-close-button mars3d-popup-color closeButton">×</span>
                      <div class="title">{title}</div>
                      <div class="label-content">
                          <div class="data-li">
                              <div class="data-label">类型：</div>
                              <div class="data-value" style="color: #4aecfaff">阈值超标</div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">内容：</div>
                              <div class="data-value" style="color: #4aecfaff">{content}</div>
                          </div>
                           <div class="data-li">
                              <div class="data-label">通知人：</div>
                              <div class="data-value" style="color: #4aecfaff">{manager_name}</div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">时间：</div>
                              <div class="data-value" style="color: #4aecfaff">{updatedTime}</div>
                          </div>
                          <div class="data-li" style="display: flex;justify-content: flex-end;">
                              <button type="button" class="btn process_btn_1" style="" onclick="${fnName}()">关闭提醒</button>
                          </div>
                  </div>
              </div>
              <div class="b-t-l"></div><div class="b-b-r"></div>
          </div>
      </div>`,
                attr: popupAttr,
              });
          },
          popupOptions: {
            zIndex: 100000001,
            template: false,
            templateEmptyStr: "",
            // closeOnClick: false,
            // offsetY: -20,
            // offsetX: -10,
            horizontalOrigin: Cesium.HorizontalOrigin.RIGHT,
            verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          },
        })
        warningLayer.addGraphic(graphic);
      }
    })
  };

  const addInsectWarningIcon = (item) => {
    const insect_list = item.insect_list;

    insect_list.forEach(obj => {
      const {insect_name, insect_count, insect_threshold} = obj;
      if (insect_count >= insect_threshold) {
        const graphic = new mars3d.graphic.DivGif({
          position: new mars3d.LngLatPoint(item.device_location.lng, item.device_location.lat),
          style: {
            // 距离显示条件
            distanceDisplayCondition: true,
            distanceDisplayCondition_far: 10000,
            distanceDisplayCondition_near: 1000,
            image: blinkIconMapIcon,
            offsetX: -30,
            width: 60,
            height: 60,
          },
          attr: item,
          popup: function (event) {
            const attr = event.graphic.attr;

            const fnName = `_cache_getTemplateHtml_${new Date().getTime()}`;

            window[fnName] = function () {
              event.graphic.closePopup(); //关闭弹窗
              event.graphic.destroy(); //没有删除警报灯
              delete window[fnName];
            }

            const popupAttr = {
              title: insect_name,
              manager_name: attr.manager_name,
              content: insect_name + "超标:" + insect_count,
              updatedTime: attr.updatedTime
            }
            // 使用模板HTML生成弹窗内容，包含标题和描述信息
            return mars3d.Util.getTemplateHtml(
              {
                // title: attr.name,
                template: `<div class="marsTiltPanel-tl marsTiltPanel-tl-theme-orange">
          <div class="marsTiltPanel-tl-wrap">
              <div class="area" style="width: 300px;">
                  <div class="arrow-lt"></div><div class="b-t"></div><div class="b-r"></div><div class="b-b"></div><div class="b-l"></div><div class="arrow-rb"></div>
                  <div class="label-wrap">
                      <img src=${warnningIconMapIcon} draggable="false" style="position: absolute;top: -34px;left: -37px;z-index: 20;;">
                      <span class="mars3d-popup-close-button mars3d-popup-color closeButton">×</span>
                      <div class="title">{title}</div>
                      <div class="label-content">
                          <div class="data-li">
                              <div class="data-label">类型：</div>
                              <div class="data-value" style="color: #4aecfaff">阈值超标</div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">内容：</div>
                              <div class="data-value" style="color: #4aecfaff">{content}</div>
                          </div>
                           <div class="data-li">
                              <div class="data-label">通知人：</div>
                              <div class="data-value" style="color: #4aecfaff">{manager_name}</div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">时间：</div>
                              <div class="data-value" style="color: #4aecfaff">{updatedTime}</div>
                          </div>
                          <div class="data-li" style="display: flex;justify-content: flex-end;">
                              <button type="button" class="btn process_btn_1" style="" onclick="${fnName}()">关闭提醒</button>
                          </div>
                  </div>
              </div>
              <div class="b-t-l"></div><div class="b-b-r"></div>
          </div>
      </div>`,
                attr: popupAttr,
              });
          },
          popupOptions: {
            zIndex: 100000001,
            template: false,
            templateEmptyStr: "",
            // closeOnClick: false,
            // offsetY: -20,
            // offsetX: -10,
            horizontalOrigin: Cesium.HorizontalOrigin.RIGHT,
            verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          },
        })
        warningLayer.addGraphic(graphic);
      }
    })
  };

  const weatherWarningFields = ["rainfall", "atmospheric_pressure", "wind_speed", "illuminance", "air_humidity", "wind_direction", "air_temperature", "solar_radiation"];

  const addWeatherWarningIcon = (item) => {
    const threshold_list = item.threshold_list;

    threshold_list.forEach(obj => {
      const {name, current_number, max_number} = obj;
      if (current_number > max_number) {
        const graphic = new mars3d.graphic.DivGif({
          position: new mars3d.LngLatPoint(item.device_location.lng, item.device_location.lat),
          style: {
            // 距离显示条件
            distanceDisplayCondition: true,
            distanceDisplayCondition_far: 10000,
            distanceDisplayCondition_near: 1000,
            image: blinkIconMapIcon,
            offsetX: -30,
            width: 60,
            height: 60,
          },
          attr: item,
          popup: function (event) {
            const attr = event.graphic.attr;

            const fnName = `_cache_getTemplateHtml_${new Date().getTime()}`;

            window[fnName] = function () {
              event.graphic.closePopup(); //关闭弹窗
              event.graphic.destroy(); //没有删除警报灯
              delete window[fnName];
            }

            const popupAttr = {
              type: name,
              title: "风向阈值",
              manager_name: attr.manager_name,
              content: name + "阈值超标:" + current_number,
              updatedTime: attr.updatedTime
            }
            // 使用模板HTML生成弹窗内容，包含标题和描述信息
            return mars3d.Util.getTemplateHtml(
              {
                // title: attr.name,
                template: `<div class="marsTiltPanel-tl marsTiltPanel-tl-theme-orange">
          <div class="marsTiltPanel-tl-wrap">
              <div class="area" style="width: 300px;">
                  <div class="arrow-lt"></div><div class="b-t"></div><div class="b-r"></div><div class="b-b"></div><div class="b-l"></div><div class="arrow-rb"></div>
                  <div class="label-wrap">
                      <img src=${warnningIconMapIcon} draggable="false" style="position: absolute;top: -34px;left: -37px;z-index: 20;;">
                      <span class="mars3d-popup-close-button mars3d-popup-color closeButton">×</span>
                      <div class="title">{title}</div>
                      <div class="label-content">
                          <div class="data-li">
                              <div class="data-label">类型：</div>
                              <div class="data-value" style="color: #4aecfaff">{type}</div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">内容：</div>
                              <div class="data-value" style="color: #4aecfaff">{content}</div>
                          </div>
                           <div class="data-li">
                              <div class="data-label">通知人：</div>
                              <div class="data-value" style="color: #4aecfaff">{manager_name}</div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">时间：</div>
                              <div class="data-value" style="color: #4aecfaff">{updatedTime}</div>
                          </div>
                          <div class="data-li" style="display: flex;justify-content: flex-end;">
                              <button type="button" class="btn process_btn_1" style="" onclick="${fnName}()">关闭提醒</button>
                          </div>
                  </div>
              </div>
              <div class="b-t-l"></div><div class="b-b-r"></div>
          </div>
      </div>`,
                attr: popupAttr,
              });
          },
          popupOptions: {
            zIndex: 100000001,
            template: false,
            templateEmptyStr: "",
            // closeOnClick: false,
            // offsetY: -20,
            // offsetX: -10,
            horizontalOrigin: Cesium.HorizontalOrigin.RIGHT,
            verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          },
        })
        warningLayer.addGraphic(graphic);
      }
    })
  };


  const addWarningIcon = (item) => {
    if (item.device_type == "土壤墒情仪") {
      addSoilWarningIcon(item);
    } else if (item.device_type == "虫情测报灯") {
      addInsectWarningIcon(item);
    } else if (item.device_type == "小型气象站") {
      addWeatherWarningIcon(item);
    } else {
      //其他类型设备
    }
  };
  /**
   * 添加主要分布图层
   *
   * 该函数用于获取主要分布数据并将其渲染为3D地图上的图标标记，
   * 包括创建图层、绑定弹窗事件以及为每个数据项创建标记点
   *
   * @returns {Promise<void>} 无返回值的异步函数
   */
    // 添加设备主要分布
  const addEquipmentDistribution = async (data, columns) => {
      // 获取主要分布数据

      // 创建新的图形图层并添加到图层组中
      distributionLayer = new mars3d.layer.GraphicLayer({});
      layerGroup.addLayer(distributionLayer);

      warningLayer = new mars3d.layer.GraphicLayer({});
      layerGroup.addLayer(warningLayer);

      // 绑定图层弹窗事件
      // bindLayerPopup();
      //     <img src="${item.warnningIcon}" style="display: ${
      //   item.warnningIcon && item.warnningIcon != "" ? "block" : "none"
      // };height: 100px;width: 100px;position: absolute;bottom: 6px;left: 87px;z-index: 1111">

      // 遍历主要分布数据列表，为每个项目创建标记点
      data.forEach((item) => {
        const graphic = new mars3d.graphic.DivGraphic({
          position: new mars3d.LngLatPoint(item.device_location.lng, item.device_location.lat),
          style: {
            html: `<div>
          <img src="${item.icon}" draggable="false"  style="width: 14vw;z-index: 11111">
          <span style="position: absolute;left: 12px;bottom: 263px;font-size: 30px;color: white; white-space: nowrap; background-color: rgba(27,33,47,0.45);padding: 10px;border-radius: 6px ">{device_name}</span>
      </div>`,
            scale: 0.5,
            offsetX: -25,
            offsetY: 10,
            horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
            verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
            distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 10000), // 按视距距离显示
            // scaleByDistance: new Cesium.NearFarScalar(1000, 1.0, 200000, 0.2),
            clampToGround: true,
          },
          // 测试点，方便调试offsetX 和 offsetY
          // testPoint: {
          //   color: "#ff0000",
          //   pixelSize: 8,
          // },
          zIndex: 10000000,
          hasZIndex: false,
          attr: item,
          pointerEvents: true, // false时不允许拾取和触发任意鼠标事件，但可以穿透div缩放地球
        });

        // 将标记点添加到图层中
        distributionLayer.addGraphic(graphic);

        // 这是警报灯
        addWarningIcon(item);
      });

      distributionLayer.bindPopup(
        function (event) {
          // 获取单个图形对象的属性信息
          const attr = event.graphic.attr;

          // 使用模板HTML生成弹窗内容，包含标题和描述信息
          return mars3d.Util.getTemplateHtml({
            // title: attr.name,
            template: getTemplateFn(attr),
            attr,
          });
        },
        {
          zIndex: 10000003,
          hasZIndex: false,
          useGraphicPostion: false,
          template: false,
          templateEmptyStr: "",
          // closeOnClick: false,
          // offsetY: -20,
          // offsetX: -10,
          horizontalOrigin: Cesium.HorizontalOrigin.RIGHT,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        }
      );
    };

  // 切换设备的隐藏
  const toggleEquipmentShow = (deviceType) => {
    // 根据记录ID获取对应的图形实体
    const entities = distributionLayer.getGraphicsByAttr(deviceType, "device_type");
    // 关闭该实体的高亮效果
    entities.forEach((entity) => {
      // debugger
      entity.show = !entity.show;
    });
  };

   const toggleEquipmentHide = (deviceType) => {
    // 根据记录ID获取对应的图形实体
    const entities = distributionLayer.getGraphicsByAttr(deviceType, "device_type");
    // 关闭该实体的高亮效果
    entities.forEach((entity) => {
      // debugger
      entity.show = false;
    });
  };

  const togglePlotWindow = (show) => {
    plotsInfoLayer.show = show;
  };

  const initMapScene = async () => {
  };

  onMounted(() => {
    // 初始化地图场景
    initMapScene();
  });

  return {
    addPlotDistribution,
    addEquipmentDistribution,
    toggleEquipmentShow,
    toggleEquipmentHide,
    togglePlotWindow,
  };
}
