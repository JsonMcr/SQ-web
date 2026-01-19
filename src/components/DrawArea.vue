<template>
  <div class="draw-area-container">
    <div ref="mapContainer" class="map-container"></div>
    <div class="map-controls" v-if="mapLoaded">
      <el-button type="primary" size="small" @click="clearDrawing" style="display: none;">清除绘制</el-button>
      <el-button type="primary" size="small" @click="fitView">适应视图</el-button>
      <el-button  size="small" @click="toggleFullscreen">
        {{ isFullscreen ? '退出全屏' : '全屏显示' }}
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'

// 组件属性定义
const props = defineProps({
  // 经纬度数据数组
  coordinates: {
    type: Array,
    default: () => []
  },
  // 高德地图key
  mapKey: {
    type: String,
    default: import.meta.env.VITE_AMAP_KEY
  },
  // 地图中心点
  center: {
    type: Array,
    default: () => [116.407428, 39.90923] // 北京天安门
  },
  // 地图缩放级别
  zoom: {
    type: Number,
    default: 15
  },
  // 多边形样式
  polygonStyle: {
    type: Object,
    default: () => ({
      fillColor: '#1791fc',
      fillOpacity: 0.3,
      strokeColor: '#1791fc',
      strokeWeight: 2,
      strokeOpacity: 0.8
    })
  }
})

// 组件事件定义
const emit = defineEmits(['mapReady', 'polygonClick', 'areaCalculated'])

// 响应式数据
const mapContainer = ref(null)
const mapLoaded = ref(false)
const map = ref(null)
const polygons = ref([])
const currentPolygon = ref(null)
const isFullscreen = ref(false)

// 高德地图脚本加载状态
let scriptLoaded = false

// 计算面积
const calculateArea = (path) => {
  if (!window.AMap || !window.AMap.GeometryUtil) {
    console.warn('高德地图几何工具未加载')
    return 0
  }
  return window.AMap.GeometryUtil.ringArea(path)
}

// 绘制多边形
const drawPolygon = (coordinates) => {
  if (!map.value || !coordinates || coordinates.length === 0) return

  // 清除现有绘制
  clearDrawing()

  try {
    // 处理单个地块或多个地块的情况
    const polygonsToDraw = Array.isArray(coordinates[0]) ? coordinates : [coordinates]
    
    // 为每个地块创建多边形
    polygonsToDraw.forEach((coords, index) => {
      if (!coords || coords.length === 0) return
      
      // 将经纬度数据转换为高德地图坐标点
      const path = coords.map(coord => new window.AMap.LngLat(coord.longitude, coord.latitude))
      
      // 创建多边形
      const polygon = new window.AMap.Polygon({
        path: path,
        ...props.polygonStyle
      })

      // 添加到地图
      polygon.setMap(map.value)
      polygons.value.push(polygon)

      // 计算面积
      const area = calculateArea(path)
      emit('areaCalculated', Math.abs(area)) // 取绝对值

      // 绑定点击事件
      polygon.on('click', (e) => {
        emit('polygonClick', e, polygon, index)
      })
    })

    // 如果有多边形，设置最后一个为当前多边形
    if (polygons.value.length > 0) {
      currentPolygon.value = polygons.value[polygons.value.length - 1]
    }

    // 自适应视图
    fitView()

  } catch (error) {
    console.error('绘制多边形失败:', error)
    ElMessage.error('绘制多边形失败')
  }
}

// 清除绘制
const clearDrawing = () => {
  polygons.value.forEach(polygon => {
    polygon.setMap(null)
  })
  polygons.value = []
  currentPolygon.value = null
}

// 适应视图
const fitView = () => {
  if (!map.value || polygons.value.length === 0) return
  
  try {
    map.value.setFitView(polygons.value, false, [20, 20, 20, 20])
  } catch (error) {
    console.error('适应视图失败:', error)
  }
}

// 全屏切换
const toggleFullscreen = () => {
  const container = mapContainer.value.parentElement
  
  if (!isFullscreen.value) {
    // 进入全屏
    if (container.requestFullscreen) {
      container.requestFullscreen()
    } else if (container.webkitRequestFullscreen) { /* Safari */
      container.webkitRequestFullscreen()
    } else if (container.msRequestFullscreen) { /* IE11 */
      container.msRequestFullscreen()
    }
    isFullscreen.value = true
    
    // 进入全屏后重新调整地图大小
    setTimeout(() => {
      if (map.value) {
        map.value.getSize()
        map.value.setFitView(polygons.value, false, [20, 20, 20, 20])
      }
    }, 100)
  } else {
    // 退出全屏
    if (document.exitFullscreen) {
      document.exitFullscreen()
    } else if (document.webkitExitFullscreen) { /* Safari */
      document.webkitExitFullscreen()
    } else if (document.msExitFullscreen) { /* IE11 */
      document.msExitFullscreen()
    }
    isFullscreen.value = false
    
    // 退出全屏后重新调整地图大小
    setTimeout(() => {
      if (map.value) {
        map.value.getSize()
        map.value.setFitView(polygons.value, false, [20, 20, 20, 20])
      }
    }, 100)
  }
}

// 处理全屏状态变化
const handleFullscreenChange = () => {
  const isFullscreenActive = !!(
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.msFullscreenElement
  )
  
  // 如果实际全屏状态与内部状态不一致，则更新内部状态
  if (isFullscreenActive !== isFullscreen.value) {
    isFullscreen.value = isFullscreenActive
    
    // 状态变化后重新调整地图大小
    setTimeout(() => {
      if (map.value) {
        map.value.getSize()
        map.value.setFitView(polygons.value, false, [20, 20, 20, 20])
      }
    }, 100)
  }
}

// 初始化地图
const initMap = () => {
  if (!window.AMap) {
    ElMessage.error('高德地图API加载失败')
    return
  }

  try {
    // 创建地图实例
    map.value = new window.AMap.Map(mapContainer.value, {
      center: props.center,
      zoom: props.zoom,
      resizeEnable: true,
      viewMode: '2D', // 使用2D视图
      features: ['bg', 'road', 'building', 'point'] // 指定显示的地图要素
    })

    // 加载几何计算工具
    window.AMap.plugin(['AMap.GeometryUtil'], () => {
      console.log('几何工具加载完成')
    })

    mapLoaded.value = true
    emit('mapReady', map.value)

    // 如果有坐标数据，立即绘制（支持单个或多个地块）
    if (props.coordinates && Array.isArray(props.coordinates) && props.coordinates.length > 0) {
      drawPolygon(props.coordinates)
    }

  } catch (error) {
    console.error('地图初始化失败:', error)
    ElMessage.error('地图初始化失败')
  }
}

// 加载高德地图脚本
const loadAMapScript = () => {
  return new Promise((resolve, reject) => {
    if (scriptLoaded) {
      resolve()
      return
    }

    // 设置Canvas2D全局配置以优化性能
    if (typeof HTMLCanvasElement !== 'undefined') {
      const originalGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(contextType, contextAttributes) {
        if (contextType === '2d') {
          contextAttributes = contextAttributes || {};
          contextAttributes.willReadFrequently = true;
        }
        return originalGetContext.call(this, contextType, contextAttributes);
      };
    }

    if (document.getElementById('amap-script')) {
      if (window.AMap) {
        scriptLoaded = true
        resolve()
      } else {
        // 等待脚本加载完成
        const checkInterval = setInterval(() => {
          if (window.AMap) {
            clearInterval(checkInterval)
            scriptLoaded = true
            resolve()
          }
        }, 100)
      }
      return
    }

    const script = document.createElement('script')
    script.id = 'amap-script'
    script.type = 'text/javascript'
    script.src = `https://webapi.amap.com/maps?v=2.0&key=${props.mapKey}&callback=initAMap`
    
    window.initAMap = () => {
      scriptLoaded = true
      resolve()
    }

    script.onerror = () => {
      reject(new Error('高德地图脚本加载失败'))
    }

    document.head.appendChild(script)
  })
}

// 监听坐标数据变化
watch(() => props.coordinates, (newCoordinates) => {
  if (mapLoaded.value && newCoordinates) {
    // 处理空数组或null的情况
    if (!Array.isArray(newCoordinates) || newCoordinates.length === 0) {
      clearDrawing()
      return
    }
    
    // 绘制多边形（支持单个或多个地块）
    drawPolygon(newCoordinates)
  }
}, { deep: true })

// 组件挂载
onMounted(async () => {
  try {
    await loadAMapScript()
    initMap()
    
    // 监听全屏状态变化
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange)
    document.addEventListener('msfullscreenchange', handleFullscreenChange)
  } catch (error) {
    console.error('组件初始化失败:', error)
    ElMessage.error('地图加载失败')
  }
})

// 组件卸载
onUnmounted(() => {
  if (map.value) {
    map.value.destroy()
  }
  
  // 移除全屏状态变化监听
  document.removeEventListener('fullscreenchange', handleFullscreenChange)
  document.removeEventListener('webkitfullscreenchange', handleFullscreenChange)
  document.removeEventListener('msfullscreenchange', handleFullscreenChange)
})

// 暴露方法给父组件
defineExpose({
  drawPolygon,
  clearDrawing,
  fitView,
  getCurrentPolygon: () => currentPolygon.value,
  getMap: () => map.value
})
</script>

<style scoped>
.draw-area-container {
  position: relative;
  width: 100%;
  height: 400px;
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow: hidden;
}

.map-container {
  width: 100%;
  height: 100%;
}

.map-controls {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 100;
  display: flex;
  gap: 8px;
}

/* 全屏样式 */
:fullscreen .draw-area-container {
  height: 100vh;
  width: 100vw;
  border: none;
  border-radius: 0;
}

:fullscreen .map-container {
  height: 100vh;
  width: 100vw;
}

/* 兼容不同浏览器的全屏前缀 */
:-webkit-full-screen .draw-area-container {
  height: 100vh;
  width: 100vw;
  border: none;
  border-radius: 0;
}

:-webkit-full-screen .map-container {
  height: 100vh;
  width: 100vw;
}

:-ms-fullscreen .draw-area-container {
  height: 100vh;
  width: 100vw;
  border: none;
  border-radius: 0;
}

:-ms-fullscreen .map-container {
  height: 100vh;
  width: 100vw;
}

:deep(.amap-logo) {
  display: none !important;
}

:deep(.amap-copyright) {
  display: none !important;
}
</style>