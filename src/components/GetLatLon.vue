<template>
  <div class="map-container">
    <div id="map-container" class="map"></div>
    <div class="search-panel" v-show="true">
       <el-input 
         id="tipinput" 
         v-model="searchKeyword"
         placeholder="请输入搜索地点" 
         class="search-input"
         clearable
         @clear="clearSearch"
       />
       <div id="searchResultPanel" class="search-result-panel"></div>
    </div>
    <div class="fullscreen-btn" @click="toggleFullscreen">
      <el-button type="primary" size="small">
        {{ isFullscreen ? '退出' : '全屏' }}
      </el-button>
    </div>
    <div class="info-panel">
      <h3 style="display: inline-block;">经纬度信息</h3>
      &nbsp;&nbsp;
      <span>经度: {{ longitude }}</span>
      &nbsp;&nbsp;
      <span>纬度: {{ latitude }}</span>
      &nbsp;&nbsp;
      <el-button type="primary" @click="clearMarker">清除标记</el-button>
    </div>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus';

// 响应式数据
const longitude = ref('');
const latitude = ref('');
const isFullscreen = ref(false); // 全屏状态
const searchKeyword = ref(''); // 搜索关键词
const VITE_BASE_URL = import.meta.env.VITE_BASE_URL
let map = null;
let marker = null;
let placeSearch = null; // 地点搜索服务
let mapInitPromise = null; // 地图初始化 Promise

// 在加载地图脚本前设置安全配置
window._AMapSecurityConfig = {
  serviceHost: VITE_BASE_URL + "/_AMapService",
};

// 初始化地图
const initMap = () => {
  /*图层参数
    * 卫星图层new AMap.TileLayer.Satellite()
    * 路网图层（叠加在卫星图上） new AMap.TileLayer.RoadNet()
    * 普通地图图层new AMap.TileLayer()
    * 自定义瓦片图层new AMap.TileLayer({tileUrl: 'https://your-server/tiles/{z}/{x}/{y}.png'})
    * WMS图层new AMap.TileLayer.WMS({url: 'https://your-server/geoserver/wms',layers: 'layer_name'})
  */
  // 创建地图实例
  map = new AMap.Map('map-container', {
    zoom: 15,//初始化缩放大小
    zooms: [3, 16],//缩放范围
    center: [98.102987, 32.978708],
    viewMode: '2D',
    layers: [
      new AMap.TileLayer.Satellite(),
      new AMap.TileLayer.RoadNet()
    ]
  });

  // 添加地图控件
  if (AMap.Scale) {
    map.addControl(new AMap.Scale());
  } else {
    console.warn('AMap.Scale 插件未加载');
  }
  
  if (AMap.ToolBar) {
    map.addControl(new AMap.ToolBar());
  } else {
    console.warn('AMap.ToolBar 插件未加载');
  }

  // 初始化地点搜索服务
  if (AMap.PlaceSearch) {
    placeSearch = new AMap.PlaceSearch({
      pageSize: 5, // 单页显示结果条数
      pageIndex: 1, // 页码
      city: '石渠县', // 城市
      map: map, // 展现结果的地图实例
      panel: 'searchResultPanel' // 结果列表将在此容器中进行展示
    });
  } else {
    console.warn('AMap.PlaceSearch 插件未加载');
  }

  // 初始化自动完成功能
  if (AMap.AutoComplete) {
    let autoOptions = {
      input: "tipinput",
      output: "searchResultPanel" // 指定输出面板
    };
    var auto = new AMap.AutoComplete(autoOptions);
    
    // 监听 el-input 的 input 事件，显示/隐藏搜索面板
    const inputElement = document.getElementById('tipinput');
    const resultPanel = document.getElementById('searchResultPanel');
    
    if (inputElement) {
      inputElement.addEventListener('input', function() {
        if (this.value.trim()) {
          resultPanel.style.display = 'block';
        } else {
          resultPanel.style.display = 'none';
        }
      });
      
      // 添加焦点事件，确保输入时显示面板
      inputElement.addEventListener('focus', function() {
        if (this.value.trim()) {
          resultPanel.style.display = 'block';
        }
      });
    }
    
    // 防止搜索结果面板的鼠标事件冒泡到地图
    if (resultPanel) {
      resultPanel.addEventListener('mousewheel', function(e) {
        e.stopPropagation();
      });
      
      resultPanel.addEventListener('DOMMouseScroll', function(e) {
        e.stopPropagation();
      });
      
      resultPanel.addEventListener('wheel', function(e) {
        e.stopPropagation();
      });
      
      // 点击面板外部时隐藏搜索结果
      document.addEventListener('click', function(e) {
        if (!inputElement.contains(e.target) && !resultPanel.contains(e.target)) {
          resultPanel.style.display = 'none';
        }
      });
    }
    
    auto.on("select", (e) => {
      if (placeSearch) {
        placeSearch.setCity(e.poi.adcode);
        placeSearch.search(e.poi.name);
      }
      // 清除搜索结果面板
      if (resultPanel) {
        resultPanel.style.display = 'none';
      }
      
      // 更新搜索关键词
      searchKeyword.value = e.poi.name;
      
      // 如果有选中地点的坐标，设置标记点
      if (e.poi && e.poi.location) {
        setMarker(e.poi.location);
        map.setCenter(e.poi.location);
        map.setZoom(15);
      }
    });
  } else {
    console.warn('AMap.AutoComplete 插件未加载');
  }

  // 只有在没有特定坐标需求时才添加默认标记点
  // 延迟添加标记点，确保地图完全加载
  setTimeout(() => {
    // 只有在当前没有标记点时才添加默认标记点
    if (!marker) {
      const initialPosition = new AMap.LngLat(98.102987, 32.978708);
      setMarker(initialPosition);
      
      // 确保标记点在视野范围内
      map.setCenter(initialPosition);
    }
  }, 500);

  // 地图点击事件
  map.on('click', (e) => {
    const lnglat = e.lnglat;
    setMarker(lnglat);
  });
};

// 设置标记点
const setMarker = (lnglat) => {
  if (!map || !lnglat) {
    console.warn('地图或坐标无效，无法设置标记点');
    return;
  }
  
  try {
    // 清除之前的标记
    if (marker) {
      map.remove(marker);
    }

    // 创建新标记
    marker = new AMap.Marker({
      position: lnglat,
      map: map,
      animation: "AMAP_ANIMATION_DROP"
    });

    // 更新经纬度
    longitude.value = lnglat.lng.toFixed(6);
    latitude.value = lnglat.lat.toFixed(6);
  } catch (error) {
    console.error('设置标记点失败:', error);
  }
};

// 设置指定位置的标记点
const setSpecificMarker = (lng, lat) => {
  // 确保经纬度是有效数字
  const longitude = parseFloat(lng);
  const latitude = parseFloat(lat);
  
  if (isNaN(longitude) || isNaN(latitude)) {
    console.warn('无效的经纬度坐标:', lng, lat);
    return;
  }
  
  // 如果地图已经初始化，直接设置标记点
  if (map) {
    const lnglat = new AMap.LngLat(longitude, latitude);
    setMarker(lnglat);
    
    // 将地图中心移动到该点
    map.setCenter(lnglat);
    
    // 适当调整缩放级别
    map.setZoom(15);
    return;
  }
  
  // 如果地图尚未初始化，等待初始化完成后再设置标记点
  if (mapInitPromise) {
    mapInitPromise.then(() => {
      const lnglat = new AMap.LngLat(longitude, latitude);
      setMarker(lnglat);
      
      // 将地图中心移动到该点
      map.setCenter(lnglat);
      
      // 适当调整缩放级别
      map.setZoom(15);
    }).catch(error => {
      console.error('设置特定标记点失败:', error);
    });
  }
};

// 清除标记
const clearMarker = () => {
  if (marker) {
    map.remove(marker);
    marker = null;
  }
  longitude.value = '';
  latitude.value = '';
};

// 全屏切换功能
const toggleFullscreen = () => {
  const mapContainer = document.querySelector('.map-container');
  if (!mapContainer) return;

  if (!isFullscreen.value) {
    // 进入全屏
    if (mapContainer.requestFullscreen) {
      mapContainer.requestFullscreen();
    } else if (mapContainer.webkitRequestFullscreen) {
      mapContainer.webkitRequestFullscreen();
    } else if (mapContainer.mozRequestFullScreen) {
      mapContainer.mozRequestFullScreen();
    } else if (mapContainer.msRequestFullscreen) {
      mapContainer.msRequestFullscreen();
    }
  } else {
    // 退出全屏
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  }
};

// 监听全屏状态变化
const handleFullscreenChange = () => {
  isFullscreen.value = !!(
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement
  );
  
  // 全屏状态改变时重新调整地图大小
  if (map) {
    setTimeout(() => {
      map.resize();
    }, 100);
  }
  
  // 重新定位搜索面板，确保在全屏模式下位置正确
  setTimeout(() => {
    const searchPanel = document.querySelector('.search-panel');
    const searchResultPanel = document.getElementById('searchResultPanel');
    
    if (searchPanel && searchResultPanel) {
      // 强制重新计算位置
      searchPanel.style.position = 'absolute';
      searchPanel.style.top = '10px';
      searchPanel.style.left = '10px';
      searchPanel.style.zIndex = '100';
      
      // 确保搜索结果面板相对于搜索面板正确定位
      searchResultPanel.style.top = '100%';
      searchResultPanel.style.left = '0';
      searchResultPanel.style.right = '0';
    }
  }, 150);
  
  // 额外延迟，确保所有浏览器都完成全屏转换
  setTimeout(() => {
    const searchResultPanel = document.getElementById('searchResultPanel');
    if (searchResultPanel && searchResultPanel.style.display === 'block') {
      // 如果面板当前是显示的，强制重排来确保位置正确
      searchResultPanel.style.display = 'none';
      searchResultPanel.offsetHeight; // 强制重排
      searchResultPanel.style.display = 'block';
    }
  }, 300);
};

// 清除搜索
const clearSearch = () => {
  searchKeyword.value = '';
  const resultPanel = document.getElementById('searchResultPanel');
  if (resultPanel) {
    resultPanel.style.display = 'none';
  }
};

// 获取当前经纬度
const getLatLon = () => {
  return {
    longitude: longitude.value,
    latitude: latitude.value
  };
};

// 组件挂载后初始化地图
onMounted(() => {
  // 监听全屏状态变化事件
  document.addEventListener('fullscreenchange', handleFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
  document.addEventListener('mozfullscreenchange', handleFullscreenChange);
  document.addEventListener('MSFullscreenChange', handleFullscreenChange);

  // 解决Canvas 2D控制台频繁警告问题
  const originalGetContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function(type, attributes) {
    if (type === '2d') {
      return originalGetContext.call(this, type, { willReadFrequently: true, ...attributes });
    }
    return originalGetContext.call(this, type, attributes);
  };

  // 创建地图初始化 Promise
  mapInitPromise = new Promise((resolve) => {
    // 动态加载高德地图JS API
    const loadMapScript = () => {
      return new Promise((resolve, reject) => {
        // 检查是否已加载
        if (window.AMap) {
          resolve();
          return;
        }
        // 创建script标签
        const script = document.createElement('script');
        const amapKey = import.meta.env.VITE_AMAP_KEY;
        script.src = `https://webapi.amap.com/maps?v=2.0&key=${amapKey}&plugin=AMap.Scale,AMap.ToolBar,AMap.PlaceSearch,AMap.AutoComplete`;
        script.async = true;
        
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('高德地图加载失败'));
        
        document.head.appendChild(script);
      });
    };

    // 加载地图并初始化
    loadMapScript()
      .then(() => {
        initMap();
        ElMessage.success('地图加载成功');
        resolve(); // 解析 Promise，表示地图初始化完成
      })
      .catch(error => {
        console.error('地图加载失败:', error);
        ElMessage.error('地图加载失败，请检查网络连接');
        resolve(); // 即使失败也解析 Promise，避免 Promise 永远 pending
      });
  });
});

// 暴露方法给父组件
defineExpose({
  getLatLon,
  clearMarker,
  setSpecificMarker
});

// 组件卸载时清理资源
onUnmounted(() => {
  // 移除全屏状态监听事件
  document.removeEventListener('fullscreenchange', handleFullscreenChange);
  document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
  document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
  document.removeEventListener('MSFullscreenChange', handleFullscreenChange);

  if (map) {
    map.destroy();
    map = null;
  }
  // 重置初始化 Promise
  mapInitPromise = null;
});
</script>

<style scoped>
.map-container {
  position: relative;
  width: 100%;
  height: 600px;
  display: flex;
  flex-direction: column;
}

.map {
  flex: 1;
  width: 100%;
  min-height: 400px;
}

.search-panel {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 100;
  width: 300px;
}

/* 确保搜索面板在全屏模式下也能正确定位 */
.map-container:fullscreen .search-panel,
.map-container:-webkit-full-screen .search-panel,
.map-container:-moz-full-screen .search-panel,
.map-container:-ms-fullscreen .search-panel {
  position: absolute !important;
  top: 10px !important;
  left: 10px !important;
}

.search-input {
  width: 100%;
}

.search-input :deep(.el-input__wrapper) {
  border-radius: 4px;
}

.search-input :deep(.el-input__inner) {
  height: 32px;
  line-height: 32px;
}

.fullscreen-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 100;
}

.info-panel {
  padding: 15px;
  background-color: #fff;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  margin-top: 10px;
}

.search-result-panel {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #e4e7ed;
  border-top: none;
  border-radius: 0 0 4px 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  max-height: 300px;
  overflow-y: auto;
  z-index: 1000;
  display: none;
  pointer-events: auto; /* 确保面板可以接收鼠标事件 */
  transform: translateZ(0); /* 强制硬件加速，防止重绘问题 */
  will-change: transform; /* 提前告知浏览器会有变化 */
}

/* 全屏模式下的搜索结果面板特殊样式 */
:fullscreen .search-result-panel,
:-webkit-full-screen .search-result-panel,
:-moz-full-screen .search-result-panel,
:-ms-fullscreen .search-result-panel {
  position: absolute !important;
  top: 100% !important;
  left: 0 !important;
  right: 0 !important;
  z-index: 2147483647 !important; /* 确保在最上层 */
}

/* 高德地图自动完成结果样式优化 */
.search-result-panel :deep(.amap_lib_placeSearch) {
  border: none !important;
  box-shadow: none !important;
}

.search-result-panel :deep(.amap_lib_placeSearch_page) {
  display: none; /* 隐藏分页控件 */
}

.info-panel h3 {
  margin-top: 0;
  margin-bottom: 10px;
  color: #303133;
}

.info-panel p {
  margin: 5px 0;
  color: #606266;
}
</style>