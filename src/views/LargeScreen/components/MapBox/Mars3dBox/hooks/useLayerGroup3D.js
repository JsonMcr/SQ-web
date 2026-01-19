// composables/useLayerGroup.js
import { onUnmounted } from "vue";

/**
 * 管理一组 mars3d 图层（包括 TileLayer、GraphicLayer 等）
 */
export function useLayerGroup(options) {
  const layerGroup = new mars3d.layer.GroupLayer({ zIndex: 1000, layers: options?.layers });

  const map = inject(options?.injectMapName ?? "mars3dMapInstance");

  //还原现场
  function restoreToMap() {
    layerGroup.show = true;
  }

  function destroyLayers() {
    layerGroup.destroy(true);
  }

  function setVisible(visible) {
    layerGroup.show = visible;
  }

  function addLayer(layer) {
    if (!map?.value?.hasLayer?.(layer)) {
      //图层的show属性莫名奇妙被覆盖为undefined，使用nextTick莫名可以避开这个问题
      // nextTick(() => {
      layerGroup.addLayer(layer);
      // });
    }
  }

  function removeLayer(layer) {
    layerGroup.removeLayer(layer);

    if (layer.destroy) {
      layer.destroy();
    }
  }

  onMounted(() => {
    if (map?.value) {
      map.value.addLayer(layerGroup);
      layerGroup.addChildsToMap();
    }
  });

  watch(
    () => map?.value,
    async () => {
      if (map.value) {
        map.value.addLayer(layerGroup);
      }
    },
    { once: true }
  );

  // 自动清理
  onUnmounted(() => {
    destroyLayers();
  });

  onActivated(() => {
    restoreToMap();
  });

  onDeactivated(() => {
    layerGroup.show = false;
  });

  return {
    setVisible,
    addLayer,
    removeLayer,
    layerGroup,
  };
}
