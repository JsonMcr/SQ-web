// composables/useLayerGroup.js
import { onUnmounted } from 'vue';

/**
 * 管理一组 mars3d 图层（包括 TileLayer、GraphicLayer 等）
 */
export function usePopupState() {
  const entities = [];
  const hasPopup = [];

  const onOpen = (event) => {
    const index = entities.findIndex(function (entity) {
      return entity == event.popup.target;
    });
    if (index >= 0) {
      hasPopup[index] = 1;
    }
  };

  const onClose = (event) => {
    const index = entities.findIndex(function (entity) {
      return entity == event.popup.target;
    });
    if (index >= 0) {
      hasPopup[index] = 0;
    }
  };

  //还原现场
  function restoreToMap() {
    hasPopup.forEach(function (has, index) {
      if (has) {
        entities[index].openPopup();
      }
      entities[index].on(mars3d.EventType.popupClose, onClose);
    });
  }

  function hiddenFromMap() {
    entities.forEach((item) => {
      item.off(mars3d.EventType.popupClose, null);
      item.closePopup();
    });
  }

  function addEntity(entity) {
    //添加实体到列表并监控popup的打开和关闭
    entities.splice(0, 0, entity);
    hasPopup.splice(0, 0, 0);
    entity.on(mars3d.EventType.popupOpen, onOpen);
    entity.on(mars3d.EventType.popupClose, onClose);
  }

  // 自动清理
  onUnmounted(() => {
    hiddenFromMap();
  });

  onActivated(() => {
    restoreToMap();
  });

  onDeactivated(() => {
    hiddenFromMap();
  });

  return {
    addEntity
  };
}
