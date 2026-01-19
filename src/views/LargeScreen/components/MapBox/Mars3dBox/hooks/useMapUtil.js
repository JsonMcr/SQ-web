import { mars3dDefaultConfig } from "../config.js";

export function useMapUtil() {
  const mapInstance = inject("mars3dMapInstance");

  const flyToTown = (township_name, options) => {
    if (!township_name || mapInstance.value == null) return;

    const townLayer = mapInstance.value.getLayerByAttr("townLayer", "name");
    const graphic = townLayer.getGraphicByAttr(township_name, "township_name");
    if (graphic) {
      mapInstance.value.flyToGraphic(graphic, options);
      graphic.openHighlight(); //做一次高亮
    }
  };

  const flyToHome = () => {
    if (mapInstance.value == null) return;

    mapInstance.value.setCameraView(mars3dDefaultConfig.scene.center);
  };

  return {
    map: mapInstance,
    flyToTown,
    flyToHome
  };
}
