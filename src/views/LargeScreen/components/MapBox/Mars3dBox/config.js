const appGlobalConfig = {
  appName: "世景天眼",
  cesiumSourcePath: "node_modules/mars3d-cesium/Build/Cesium/", // cesium库安装目录
  cesiumRunPath: "/lib/Cesium", // cesium运行时路径
  // '70b8535fc022b81beec96ac89f18a96b' // 王一团队信息
  amapApiToken: "4125ba9bbfbcabd725f91b36f30cdc84", // vonshine740@163.com个人开发者
  // eventBusUri: `ws://${import.meta.env?.VITE_APP_SOCKET}/image-capture/shs/bus?uid={userId}`,
  // 天地图token
  // tdtTokens: ['a6b633bfc2aa4f0438a5e14c48a5f37b'],
  // tdtTokens: ["402815d80acdbe581c7b60cd703d5e8f"],
  tdtTokens: ["789e558be762ff832392a0393fd8a4f1"],
  // 地图的初始视角
  // viewport: { lat: 41.587396, lng: 86.61231, alt: 29000000, heading: 360, pitch: -90 }
  // 新疆视角
  // viewport: { lat: 41.790504, lng: 88.362889, alt: 2628756, heading: 360, pitch: -90 },
  viewport: { lat: 31.303868, lng: 98.615727, alt: 260096.6, heading: 350.4, pitch: -52.9 },
};

// const center = { lat: 31.303868, lng: 98.615727, alt: 260096.6, heading: 350.4, pitch: -52.9 };
// const center = {"lat":30.984006,"lng":98.435061,"alt":230210.5,"heading":356,"pitch":-45.3};
const center = {
  "lat": 31.023089,
  "lng": 98.831896,
  "alt": 451646.4,
  "heading": 350.5,
  "pitch": -61.1
};
// const center = {"lat":30.022816,"lng":98.63117,"alt":426479.6,"heading":356,"pitch":-45.3};

export const mars3dDefaultConfig = {
  scene: {
    requestRenderMode: true,
    maximumRenderTimeChange: 1, // 最大渲染时间变化
    logarithmicDepthBuffer: true, // 对数深度缓冲区[当 贴地面 出现 阴影体 时设置下]
    sceneMode: 3, //  1：2.5 2：2D  3：3D
    center,
    showSun: false,
    showMoon: false,
    showSkyBox: false,
    showSkyAtmosphere: false, // 关闭球周边的白色轮廓 map.scene.skyAtmosphere = false
    fog: false,
    fxaa: false,
    shadows: { enabled: false }, // 关闭阴影，大幅降低 GPU 负载
    debugShowFramesPerSecond : false,
    debugShowBoundingVolumes : false,
    debugShowFrustums : false,
    globe: {
      showGroundAtmosphere: false, // 关闭大气（球表面白蒙蒙的效果）
      depthTestAgainstTerrain: false, // true时没有墙
      baseColor: "#546a53",
      enableLighting: false, // 关闭光照计算
    },
    cameraController: {
      zoomFactor: 2.0,
      minimumZoomDistance: 1000,
      maximumZoomDistance: 600000,
      enableRotate: true,
      enableZoom: true,
      constrainedAxis: false, // 解除在南北极区域鼠标操作限制
    },
    contextOptions: {
      webgl: {
        preserveDrawingBuffer: false,
        powerPreference: "high-performance", // 优先性能
      },
    },
    mapProjection: mars3d.CRS.EPSG3857, // 2D下展示墨卡托投影
    mapMode2D: Cesium.MapMode2D.INFINITE_SCROLL, // 2D下左右一直可以滚动重复世界地图
  },
  terrain: {
    url: "//data.mars3d.cn/terrain",
    show: false, // 关闭地形
    qualityFactor: 0.5, // 降低地形质量（0~1）
    skipLevels: 1, // 跳过某些层级细节
    requestVertexNormals: false, // 不请求法线数据
  },
  control: {
    // compass: {
    //     bottom: 'toolbar',
    //     right: '5px'
    // },
    baseLayerPicker: false, // 关闭底图选择器
    geocoder: false, // 关闭地理编码器
    homeButton: false, // 关闭主页按钮
    sceneModePicker: false, // 关闭场景模式选择器
    navigationHelpButton: false, // 关闭导航帮助按钮
    fullscreenButton: false, // 关闭全屏按钮
    distanceLegend: false,
    locationBar: false,
    // contextmenu: false, // 禁用右键菜单
    // timeline:true,
    // timeline: {
    //   zoom: false,
    //   style: { left: '250px' },
    //   // parentContainer: mapAnimateCoontrol.value
    // },
    // animation: true
  },
  // 性能优化参数
  performance: {
    dynamicScreenSpaceError: true, // 动态屏幕空间误差
    dynamicScreenSpaceErrorDensity: 0.00278, // 动态屏幕空间误差密度
    maximumScreenSpaceError: 4, // 最大屏幕空间误差
    preferLeaves: true, // 优先加载叶子节点
    skipLevelOfDetail: true, // 跳过细节层次
  },
  // basemaps: [
  //   {
  //     pid: 10,
  //     name: '天地图影像',
  //     icon: 'img/basemaps/tdt_img.png',
  //     type: 'group',
  //     layers: [
  //       {
  //         name: '底图',
  //         type: 'tdt',
  //         layer: 'img_d',
  //       },
  //       {
  //         name: '注记',
  //         type: 'tdt',
  //         layer: 'img_z',
  //       },
  //     ],
  //     show: true,
  //   },
  // ],
  basemaps: [
    // {
    //   name: '百度地图',
    //   type: 'baidu',
    //   layer: 'vec', // 矢量地图
    //   show: true
    // },
    {
      name: "天地图影像",
      icon: "img/basemaps/tdt_img_tech.png",
      type: "group",
      show: true,
      zIndex: 5,
      layers: [
        {
          name: "科技底图",
          type: "tdt",
          layer: "img_d",
          crs: "EPSG:4326",
          key: appGlobalConfig.tdtTokens,
          zIndex: 5,
          opacity: 0.92,
          style: {
            filter: `
              brightness(0.68)
              contrast(1.45)
              saturate(2.15)
              hue-rotate(205deg)
            `,
            // 自定义伽马校正
            gamma: 1.75,
          },
        },
        {
          // minimumLevel:12,
          // maximumLevel:15,
          show:false,
          rectangle: {
            xmin: 73.4,
            xmax: 135.05,
            ymin: 3.51,
            ymax: 53.37,
          },
          name: "科技注记",
          type: "tdt",
          layer: "img_z",
          crs: "EPSG:4326",
          key: appGlobalConfig.tdtTokens,
          zIndex: 6,
          opacity: 0.92,
          style: {
            filter: `
              brightness(1.12)
              contrast(1.28)
              saturate(1.35)
            `,
          },
        },
      ],
    },
    {
      name: "天地图电子",
      icon: "img/basemaps/tdt_vec.png",
      type: "group",
      show: false,
      zIndex: 2,
      layers: [
        {
          name: "底图",
          type: "tdt",
          layer: "vec_d",
          crs: "EPSG:4326",
          key: appGlobalConfig.tdtTokens,
          zIndex: 2,
        },
        {
          rectangle: {
            xmin: 73.4,
            xmax: 135.05,
            ymin: 3.51,
            ymax: 53.37,
          },
          // minimumLevel:10,
          name: "注记",
          type: "tdt",
          layer: "vec_z",
          crs: "EPSG:4326",
          key: appGlobalConfig.tdtTokens,
          zIndex: 3,
        },
      ],
    },
    {
      id: 2017,
      pid: 10,
      name: "蓝色底图",
      icon: "https://data.mars3d.cn/img/thumbnail/basemap/my_blue.png",
      type: "gaode",
      layer: "vec",
      chinaCRS: "GCJ02",
      invertColor: true,
      filterColor: "#1a5f8a",
      brightness: 0.8,
      contrast: 1.8,
      saturate: 2.2,
      // hueRotate:'215deg',
      saturation: 0,
      gamma: 0.35,
      // 高级调色参数
      // opacity: 0.92,
      hue: 1,
      zIndex: 0,
      show: false,
    },
  ],
  layers: [],
};
