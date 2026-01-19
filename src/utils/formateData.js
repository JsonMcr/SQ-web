import {getFontSize} from "@/utils/em.js";

// 专门针对您提供的数据结构的处理函数
export function processYourPastureData(data) {
  const cropMap = new Map();

  data.forEach(item => {
    const cropName = item.forage_crop_name;
    const varietyName = item.variety_name;
    const areaRatio = item.area_ratio;

    if (!cropMap.has(cropName)) {
      cropMap.set(cropName, {
        name: cropName,
        value: 0,
        children: []
      });
    }

    const cropNode = cropMap.get(cropName);

    // 创建品种节点
    const varietyNode = {
      name: varietyName,
      value: areaRatio
    };

    cropNode.children.push(varietyNode);
  });

  // 计算总和并排序
  const result = Array.from(cropMap.values()).map(crop => {

    // 获取最大的那个品种
    let max_number_variety = {
      value: 0
    };

    const totalArea = crop.children.reduce((sum, child) => {
      child.label = {
        fontSize: getFontSize(0),           // 字体大小
        color: 'rgba(255,255,255,1)',          // 字体颜色
      }
      // 记录最大的品种
      if (max_number_variety.value < child.value) {
        max_number_variety = child;
      }
      // 将累计返回
      return (sum + child.value)
    }, 0);

    max_number_variety.label = {
      fontSize: getFontSize(12),
      color: 'rgba(255,255,255,1)',
    }

    crop.value = parseFloat(totalArea.toFixed(1));

    // 按面积降序排列品种
    crop.children.sort((a, b) => b.value - a.value);

    return crop;
  });

  // 按总面积降序排列作物类别
  result.sort((a, b) => {
    a.label = {
      fontSize: getFontSize(12),
      color: 'rgba(255,255,255,1)',
    }
    b.label = {
      fontSize: getFontSize(12),
      color: 'rgba(255,255,255,1)',
    }
    return (b.value - a.value)
  });

  return [{
    name: '牧草',
    children: result,
    label:{
      color: 'rgba(255,255,255,1)',
      verticalAlign:"bottom",
      lineHeight: getFontSize(26),
    }
  }];
}

// 使用
// const yourData = processYourPastureData(rawData.data);
// console.log(yourData);


