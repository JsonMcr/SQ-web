import insectPestSituationTemplateFn
  from "@/views/LargeScreen/components/MapBox/Mars3dBox/utils/templateHtml/insectPestSituation.js";
import soilMoistureMeterFn
  from "@/views/LargeScreen/components/MapBox/Mars3dBox/utils/templateHtml/soilMoistureMeter.js";
import smallWeatherStationFn
  from "@/views/LargeScreen/components/MapBox/Mars3dBox/utils/templateHtml/smallWeatherStation.js";
import videoSurveillanceFn ,{startVideoFn}
  from "@/views/LargeScreen/components/MapBox/Mars3dBox/utils/templateHtml/videoSurveillance.js";

const getTemplateFn = (paramsObj) => {
  const device_type = String(paramsObj.device_type).trim();
  if (device_type === "虫情测报灯" || device_type.includes('虫情测报')) {
    return insectPestSituationTemplateFn(paramsObj);
  }

  if (device_type === '土壤墒情仪' || device_type.includes('土壤墒')) {
    return soilMoistureMeterFn(paramsObj)
  }

  if (device_type === '小型气象站' || device_type.includes('小型气象')) {
    return smallWeatherStationFn(paramsObj);
  }

  if (device_type === '视频监控-2025-1号' || device_type.includes('视频监控')) {
    startVideoFn(paramsObj.video_url);
    return videoSurveillanceFn(paramsObj)
  }
}


export default getTemplateFn
