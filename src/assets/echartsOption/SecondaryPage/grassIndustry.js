// 二级页面的 echarts 配置
import {getFontSize} from "@/utils/em.js";

// const fontSize = getFontSize(12);
export const item_1 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  grid: {
    top: "0%",
    left: "0%",
    right: "0%",
    bottom: "0%"
  },
  tooltip: {
    trigger: 'item',
    formatter: function (params) {
      return `${params.marker} ${params.name}<br/>
              数值: ${params.value}<br/>
              占比: ${params.percent}%`;
    },
    textStyle: {
      fontSize: getFontSize(18)
    },
  },
  legend: {
    top: 'center',
    right: '10%',
    orient: "vertical",
    icon: 'circle',
    // 图例格式化 - 在名称后面添加数值和百分比
    formatter: function (name) {
      // 找到对应的数据项
      const item = item_1.series[0].data.find(d => d.name === name);
      if (item) {
        // 返回格式化文本：名称 + 数值 + 百分比，并加粗显示
        return `{name|${name}}  {value|${item.value} }`;
      }
      return name;
    },
    textStyle: {
      fontSize: getFontSize(12),
      rich: {
        name: {
          fontSize: getFontSize(14),
          fontWeight: 400,
          color: 'rgba(255,255,255,0.8)',
          padding: [0, getFontSize(20), 0, 0],
          width: 70,
        },
        value: {
          fontSize: getFontSize(18),
          fontWeight: 'bold',
          align: 'right',  // 右对齐
          color: '#ffffff',
          padding: [0, 0, 0, 0],
          width: 40,
        }
      }
    },
    // textStyle: {
    //   color: "#ffffff"
    // }
  },
  series: [
    {
      name: '品种种植面积',
      type: 'pie',
      radius: ['40%', '70%'],
      center: ["23%", 'center'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 4,
        borderColor: 'rgba(255,255,255,0)',
        borderWidth: 2
      },
      padAngle: 2,
      label: {
        show: true,
        position: 'outer', // 标签位置在外部
        // alignTo: 'edge', // 对齐到边缘
        // // margin: 20, // 外边距
        // formatter: '{b}\n{c} ({d}%)', // 格式化显示内容
        formatter: '{b}\n{d}%', // 格式化显示内容
        color: '#ffffff', // 文字颜色
        fontSize: getFontSize(14),
        // fontWeight: 'normal',
        // textBorderColor: 'transparent'
      },
      labelLine: {
        show: true,
        length: "2%",
        length2: "2%",
        smooth: true,
        lineStyle: {
          width: 2
        }
      },
      emphasis: {
        label: {
          show: true,
          fontSize: getFontSize(14),
          fontWeight: 'bold',
          color: "#ffffff"
        }
      },
      data: [
        // {value: 112, name: '干草', labelLine: {show: false}, label: {show: false}},
        // {value: 112, name: '鲜草', labelLine: {show: false}, label: {show: false}},
        // {value: 112, name: '青储', labelLine: {show: false}, label: {show: false}},
        // {value: 82, name: '其他'}
      ]
    }
  ]
}

export const item_2 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  legend: {
    show: true,
    right: "2%",
    top: "2%",
    textStyle: {
      color: "#A4C1D0",
      fontSize: getFontSize(14)
    },
    // icon: "pin"
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    textStyle: {
      fontSize: getFontSize(18)
    },
    // axisPointer: {
    //   type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
    //   label: {
    //     backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
    //   }
    // },
    // formatter: "{c}%",
    // formatter: function (params) {
    //   // 格式化 tooltip 显示内容，在数值后面添加 %
    //   let result = params[0].name + '<br>';
    //   params.forEach(function (item) {
    //     result += item.marker + ' ' + item.seriesName + ': ' + item.value + '%<br>';
    //   });
    //   return result;
    // },
    // feature: {
    //   saveAsImage: {}
    // }
  },
  grid: {
    top: "20%",
    left: "10%",
    right: "10%",
    bottom: "20%"
  },
  xAxis: {
    type: 'category',
    data: [],
    boundaryGap: false,
    // X 轴文字样式
    axisLabel: {
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "品种种植趋势",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      // stack: 'Total',
      name: '燕麦草',
      data: [],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
      // symbol: 'circle', // 数据点符号
      symbolSize: 6, // 数据点大小
      color: '#0BD9E9',
      // 线条样式
      lineStyle: {
        color: '#0BD9E9', // 曲线颜色
        width: 3, // 曲线宽度
        type: 'solid' // 实线
      },
      // 面积渐变填充
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0,
            color: 'rgba(11,217,233,0.6)' // 顶部颜色（较深）
          }, {
            offset: 1,
            color: 'rgba(11,217,233,0)' // 底部颜色（较浅，接近透明）
          }]
        }
      },
    },
    {
      // stack: 'Total',
      name: '青稞草',
      data: [],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
      color: '#1D5FF7',
      // symbol: 'circle', // 数据点符号
      symbolSize: 6, // 数据点大小
      // 线条样式
      lineStyle: {
        color: '#1D5FF7', // 曲线颜色
        width: 3, // 曲线宽度
        type: 'solid' // 实线
      },
      // 面积渐变填充
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0,
            color: 'rgba(29,95,247,0.6)' // 顶部颜色（较深）
          }, {
            offset: 1,
            color: 'rgba(29,95,247,0)' // 底部颜色（较浅，接近透明）
          }]
        }
      },
    },
    {
      // stack: 'Total',
      name: '苔草',
      data: [],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
      // symbol: 'circle', // 数据点符号
      symbolSize: 6, // 数据点大小
      color: '#F8C541',
      // 线条样式
      lineStyle: {
        color: '#F8C541', // 曲线颜色
        width: 3, // 曲线宽度
        type: 'solid' // 实线
      },
      // 面积渐变填充
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0,
            color: 'rgba(248,197,65,0.6)' // 顶部颜色（较深）
          }, {
            offset: 1,
            color: 'rgba(248,197,65,0)' // 底部颜色（较浅，接近透明）
          }]
        }
      },
    },
    {
      // stack: 'Total',
      name: '披碱草',
      data: [],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
      // symbol: 'circle', // 数据点符号
      symbolSize: 6, // 数据点大小
      color: '#FF9B47',
      // 线条样式
      lineStyle: {
        color: '#FF9B47', // 曲线颜色
        width: 3, // 曲线宽度
        type: 'solid' // 实线
      },
      // 面积渐变填充
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0,
            color: 'rgba(255,155,71,0.6)' // 顶部颜色（较深）
          }, {
            offset: 1,
            color: 'rgba(255,155,71,0)' // 底部颜色（较浅，接近透明）
          }]
        }
      },
    },
  ]
}

export const item_3 = {
  grid: {
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  },
  tooltip: {
    trigger: 'item',
    formatter: function (params) {
      return `${params.marker} ${params.name}<br/>
              数值: ${params.value}<br/>
              占比: ${params.percent}%`;
    },
    textStyle: {
      fontSize: getFontSize(18)
    },
  },
  legend: {
    top: '5%',
    left: 'center',
    show: false,
  },
  series: [
    {
      label: {
        show: true,
        position: 'outer', // 标签位置在外部
        // alignTo: 'edge', // 对齐到边缘
        // // margin: 20, // 外边距
        formatter: '{b}\n{c}', // 格式化显示内容
        color: '#ffffff', // 文字颜色
        fontSize: getFontSize(14),
        lineHeight: getFontSize(18),
        // fontWeight: 'normal',
        // textBorderColor: 'transparent'
      },
      labelLine: {
        show: true,
        smooth: false,
        lineStyle: {
          width: 2
        }
      },
      emphasis: {
        label: {
          show: true,
          fontSize: getFontSize(16),
          fontWeight: 'bold',
          color: "#ffffff"
        }
      },
      padAngle: 2,
      name: '品种产量',
      type: 'pie',
      radius: ['100%', '135%'],
      center: ['center', '90%'],
      // adjust the start and end angle
      startAngle: 180,
      endAngle: 360,
      itemStyle: {
        borderRadius: 4,
      },
      data: [
        // {value: 1048, name: '青稞草'},
        // {value: 735, name: '燕麦草'},
        // {value: 484, name: '苔草'},
        // {value: 300, name: '披碱草'}
      ]
    }
  ]
};

export const item_4 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  grid: {
    top: "0%",
    left: "0%",
    right: "0%",
    bottom: "0%"
  },
  tooltip: {
    trigger: 'item',
    formatter: function (params) {
      return `${params.marker} ${params.name}<br/>
              数值: ${params.value}<br/>
              占比: ${params.percent}%`;
    },
    textStyle: {
      fontSize: getFontSize(18)
    },
  },
  legend: {
    show: false,
    top: 'center',
    right: '10%',
    orient: "vertical",
    icon: 'circle',
    // 图例格式化 - 在名称后面添加数值和百分比
    formatter: function (name) {
      // 找到对应的数据项
      const item = item_4.series[0].data.find(d => d.name === name);
      if (item) {
        // 返回格式化文本：名称 + 数值 + 百分比，并加粗显示
        return `{name|${name}} {value|${item.value} }`;
      }
      return name;
    },
    textStyle: {
      fontSize: getFontSize(12),
      rich: {
        name: {
          fontSize: getFontSize(12),
          fontWeight: 400,
          color: '#ffffff',
          padding: [0, 0, 0, 0]
        },
        value: {
          fontSize: getFontSize(13),
          fontWeight: 'bold',
          color: '#ffffff',
          padding: [0, 0, 0, 0]
        }
      }
    },
    // textStyle: {
    //   color: "#ffffff"
    // }
  },
  series: [
    {
      name: '青引一号燕麦',
      type: 'pie',
      radius: ['55%', '70%'],
      center: ["center", 'center'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 4,
        borderColor: 'rgba(255,255,255,0)',
        borderWidth: 2
      },
      padAngle: 6,
      label: {
        show: true,
        position: 'outer', // 标签位置在外部
        // alignTo: 'edge', // 对齐到边缘
        // // margin: 20, // 外边距
        // formatter: '{b}\n{c} ({d}%)', // 格式化显示内容
        formatter: '{b}\n{d}%', // 格式化显示内容
        color: '#ffffff', // 文字颜色
        fontSize: getFontSize(14),
        lineHeight: getFontSize(18),
        // fontWeight: 'normal',
        // textBorderColor: 'transparent'
      },
      labelLine: {
        show: true,
        length: "3.5%",
        // length2: "2%",
        smooth: false,
        lineStyle: {
          width: 2
        }
      },
      emphasis: {
        label: {
          show: true,
          fontSize: getFontSize(14),
          fontWeight: 'bold',
          color: "#ffffff"
        }
      },
      data: [
        // {value: 112, name: '干草'},
        // {value: 112, name: '鲜草'},
        // {value: 112, name: '青储'},
        // {value: 82, name: '其他'}
      ]
    }
  ]
}

export const item_5 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  grid: {
    top: "0%",
    left: "0%",
    right: "0%",
    bottom: "0%"
  },
  tooltip: {
    trigger: 'item',
    formatter: function (params) {
      return `${params.marker} ${params.name}<br/>
              数值: ${params.value}<br/>
              占比: ${params.percent}%`;
    },
    textStyle: {
      fontSize: getFontSize(18)
    },
  },
  legend: {
    show: false,
    top: 'center',
    right: '10%',
    orient: "vertical",
    icon: 'circle',
    // 图例格式化 - 在名称后面添加数值和百分比
    formatter: function (name) {
      // 找到对应的数据项
      const item = item_5.series[0].data.find(d => d.name === name);
      if (item) {
        // 返回格式化文本：名称 + 数值 + 百分比，并加粗显示
        return `{name|${name}} {value|${item.value} }`;
      }
      return name;
    },
    textStyle: {
      fontSize: getFontSize(12),
      rich: {
        name: {
          fontSize: getFontSize(12),
          fontWeight: 400,
          color: '#ffffff',
          padding: [0, 0, 0, 0]
        },
        value: {
          fontSize: getFontSize(13),
          fontWeight: 'bold',
          color: '#ffffff',
          padding: [0, 0, 0, 0]
        }
      }
    },
    // textStyle: {
    //   color: "#ffffff"
    // }
  },
  series: [
    {
      name: '梦龙燕麦',
      type: 'pie',
      radius: ['55%', '70%'],
      center: ["center", 'center'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 4,
        borderColor: 'rgba(255,255,255,0)',
        borderWidth: 2
      },
      padAngle: 6,
      label: {
        show: true,
        position: 'outer', // 标签位置在外部
        // alignTo: 'edge', // 对齐到边缘
        // // margin: 20, // 外边距
        // formatter: '{b}\n{c} ({d}%)', // 格式化显示内容
        formatter: '{b}\n{d}%', // 格式化显示内容
        color: '#ffffff', // 文字颜色
        fontSize: getFontSize(14),
        lineHeight: getFontSize(18),
        // fontWeight: 'normal',
        // textBorderColor: 'transparent'
      },
      labelLine: {
        show: true,
        // length: "2%",
        // length2: "2%",
        smooth: false,
        lineStyle: {
          width: 2
        }
      },
      emphasis: {
        label: {
          show: true,
          fontSize: getFontSize(14),
          fontWeight: 'bold',
          color: "#ffffff"
        }
      },
      data: [
        // {value: 112, name: '干草'},
        // {value: 112, name: '鲜草'},
        // {value: 112, name: '青储'},
        // {value: 82, name: '其他'}
      ]
    }
  ]
}

export const item_6 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  grid: {
    top: "0%",
    left: "0%",
    right: "0%",
    bottom: "0%"
  },
  tooltip: {
    trigger: 'item',
    formatter: function (params) {
      return `${params.marker} ${params.name}<br/>
              数值: ${params.value}<br/>
              占比: ${params.percent}%`;
    },
    textStyle: {
      fontSize: getFontSize(18)
    },
  },
  legend: {
    show: false,
    top: 'center',
    right: '10%',
    orient: "vertical",
    icon: 'circle',
    // 图例格式化 - 在名称后面添加数值和百分比
    formatter: function (name) {
      // 找到对应的数据项
      const item = item_6.series[0].data.find(d => d.name === name);
      if (item) {
        // 返回格式化文本：名称 + 数值 + 百分比，并加粗显示
        return `{name|${name}} {value|${item.value} }`;
      }
      return name;
    },
    textStyle: {
      fontSize: getFontSize(12),
      rich: {
        name: {
          fontSize: getFontSize(12),
          fontWeight: 400,
          color: '#ffffff',
          padding: [0, 0, 0, 0]
        },
        value: {
          fontSize: getFontSize(13),
          fontWeight: 'bold',
          color: '#ffffff',
          padding: [0, 0, 0, 0]
        }
      }
    },
    // textStyle: {
    //   color: "#ffffff"
    // }
  },
  series: [
    {
      name: '川西 垂穗披碱草',
      type: 'pie',
      radius: ['55%', '70%'],
      center: ["center", 'center'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 4,
        borderColor: 'rgba(255,255,255,0)',
        borderWidth: 2
      },
      padAngle: 6,
      label: {
        show: true,
        position: 'outer', // 标签位置在外部
        // alignTo: 'edge', // 对齐到边缘
        // // margin: 20, // 外边距
        // formatter: '{b}\n{c} ({d}%)', // 格式化显示内容
        formatter: '{b}\n{d}%', // 格式化显示内容
        color: '#ffffff', // 文字颜色
        fontSize: getFontSize(14),
        lineHeight: getFontSize(18),
        // fontWeight: 'normal',
        // textBorderColor: 'transparent'
      },
      labelLine: {
        show: true,
        // length: "2%",
        // length2: "2%",
        smooth: false,
        lineStyle: {
          width: 2
        }
      },
      emphasis: {
        label: {
          show: true,
          fontSize: getFontSize(14),
          fontWeight: 'bold',
          color: "#ffffff"
        }
      },
      data: [
        // {value: 112, name: '干草'},
        // {value: 112, name: '鲜草'},
        // {value: 112, name: '青储'},
        // {value: 82, name: '其他'}
      ]
    }
  ]
}

export const item_7 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  grid: {
    top: "0%",
    left: "0%",
    right: "0%",
    bottom: "0%"
  },
  tooltip: {
    trigger: 'item',
    formatter: function (params) {
      return `${params.marker} ${params.name}<br/>
              数值: ${params.value}<br/>
              占比: ${params.percent}%`;
    },
    textStyle: {
      fontSize: getFontSize(18)
    },
  },
  legend: {
    show: false,
    top: 'center',
    right: '10%',
    orient: "vertical",
    icon: 'circle',
    // 图例格式化 - 在名称后面添加数值和百分比
    formatter: function (name) {
      // 找到对应的数据项
      const item = item_7.series[0].data.find(d => d.name === name);
      if (item) {
        // 返回格式化文本：名称 + 数值 + 百分比，并加粗显示
        return `{name|${name}} {value|${item.value} }`;
      }
      return name;
    },
    textStyle: {
      fontSize: getFontSize(12),
      rich: {
        name: {
          fontSize: getFontSize(12),
          fontWeight: 400,
          color: '#ffffff',
          padding: [0, 0, 0, 0]
        },
        value: {
          fontSize: getFontSize(13),
          fontWeight: 'bold',
          color: '#ffffff',
          padding: [0, 0, 0, 0]
        }
      }
    },
    // textStyle: {
    //   color: "#ffffff"
    // }
  },
  series: [
    {
      name: '石渠 2 号 垂穗披碱草',
      type: 'pie',
      radius: ['55%', '70%'],
      center: ["center", 'center'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 4,
        borderColor: 'rgba(255,255,255,0)',
        borderWidth: 2
      },
      padAngle: 6,
      label: {
        show: true,
        position: 'outer', // 标签位置在外部
        // alignTo: 'edge', // 对齐到边缘
        // // margin: 20, // 外边距
        // formatter: '{b}\n{c} ({d}%)', // 格式化显示内容
        formatter: '{b}\n{d}%', // 格式化显示内容
        color: '#ffffff', // 文字颜色
        fontSize: getFontSize(14),
        lineHeight: getFontSize(18),
        // fontWeight: 'normal',
        // textBorderColor: 'transparent'
      },
      labelLine: {
        show: true,
        // length: "2%",
        // length2: "2%",
        smooth: false,
        lineStyle: {
          width: 2
        }
      },
      emphasis: {
        label: {
          show: true,
          fontSize: getFontSize(14),
          fontWeight: 'bold',
          color: "#ffffff"
        }
      },
      data: [
        // {value: 112, name: '干草'},
        // {value: 112, name: '鲜草'},
        // {value: 112, name: '青储'},
        // {value: 82, name: '其他'}
      ]
    }
  ]
}

export const item_8 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    axisPointer: {
      type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
      label: {
        backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
      }
    },
    textStyle: {
      fontSize: getFontSize(18)
    },
    // formatter: function (params) {
    //   let result = `${params[0].name}<br/>`;
    //   params.forEach(item => {
    //     const unit = '万元';
    //     result += `${item.seriesName}: <strong>${item.value}</strong> ${unit}<br/>`;
    //   });
    //   return result;
    // }
  },
  grid: {
    top: "10%",
    left: "18%",
    right: "10%",
    bottom: "30%"
  },
  xAxis: {
    type: 'category',
    data: [],
    // X 轴文字样式
    axisLabel: {
      interval: 0,
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal', // 文字粗细
      formatter: function (value) {
        return value.split('').join('\n');
      }
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "品种库存",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      name: '品种库存',
      data: [],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#2362ED"
      },
    },
  ]
}

export const item_9 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    textStyle: {
      fontSize: getFontSize(18)
    },
    // axisPointer: {
    //   type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
    //   label: {
    //     backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
    //   }
    // },
    // formatter: function (params) {
    //   let result = `${params[0].name}<br/>`;
    //   params.forEach(item => {
    //     const unit = item.seriesName === '总产值' ? '万元' : '%';
    //     result += `${item.seriesName}: <strong>${item.value}</strong> ${unit}<br/>`;
    //   });
    //   return result;
    // }
  },
  grid: {
    top: "20%",
    left: "10%",
    right: "10%",
    bottom: "20%"
  },
  xAxis: {
    type: 'category',
    data: [],
    boundaryGap: false,
    // X 轴文字样式
    axisLabel: {
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "燕麦交易趋势",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      name: '燕麦交易趋势',
      data: [],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
      // symbol: 'circle', // 数据点符号
      symbolSize: 6, // 数据点大小
      // 线条样式
      lineStyle: {
        color: '#2362ED', // 曲线颜色
        width: 3, // 曲线宽度
        type: 'solid' // 实线
      },
      // 面积渐变填充
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0,
            color: 'rgba(35,98,237,0.5)' // 顶部颜色（较深）
          }, {
            offset: 1,
            color: 'rgba(35,98,237,0)' // 底部颜色（较浅，接近透明）
          }]
        }
      },
    }
  ]
}

export const item_10 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    textStyle: {
      fontSize: getFontSize(18)
    },
    // axisPointer: {
    //   type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
    //   label: {
    //     backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
    //   }
    // },
    // formatter: function (params) {
    //   let result = `${params[0].name}<br/>`;
    //   params.forEach(item => {
    //     const unit = item.seriesName === '总产值' ? '万元' : '%';
    //     result += `${item.seriesName}: <strong>${item.value}</strong> ${unit}<br/>`;
    //   });
    //   return result;
    // }
  },
  grid: {
    top: "20%",
    left: "10%",
    right: "10%",
    bottom: "20%"
  },
  xAxis: {
    type: 'category',
    data: [],
    boundaryGap: false,
    // X 轴文字样式
    axisLabel: {
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "披碱草交易趋势",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      name: '披碱草交易趋势',
      data: [],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
      // symbol: 'circle', // 数据点符号
      symbolSize: 6, // 数据点大小
      // 线条样式
      lineStyle: {
        color: '#0BD9E9', // 曲线颜色
        width: 3, // 曲线宽度
        type: 'solid' // 实线
      },
      // 面积渐变填充
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0,
            color: 'rgba(11,217,233,0.5)' // 顶部颜色（较深）
          }, {
            offset: 1,
            color: 'rgba(11,217,233,0.0)' // 底部颜色（较浅，接近透明）
          }]
        }
      },
    }
  ]
}

export const item_1_1 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    textStyle: {
      fontSize: getFontSize(18)
    },
  },
  grid: {
    top: "20%",
    left: "14%",
    right: "10%",
    bottom: "12%"
  },
  xAxis: {
    type: 'category',
    data: [],
    boundaryGap: false,
    // X 轴文字样式
    axisLabel: {
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "历年牧草总产量",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      name: '历年牧草总产量',
      data: [],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
      // symbol: 'circle', // 数据点符号
      symbolSize: 6, // 数据点大小
      // 线条样式
      lineStyle: {
        color: '#2362ED', // 曲线颜色
        width: 3, // 曲线宽度
        type: 'solid' // 实线
      },
      // 面积渐变填充
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0,
            color: 'rgba(35,98,237,0.5)' // 顶部颜色（较深）
          }, {
            offset: 1,
            color: 'rgba(35,98,237,0)' // 底部颜色（较浅，接近透明）
          }]
        }
      },
    }
  ]
}

export const item_1_2 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    axisPointer: {
      type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
      label: {
        backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
      }
    },
    textStyle: {
      fontSize: getFontSize(18)
    }
  },
  grid: {
    top: "20%",
    left: "10%",
    right: "10%",
    bottom: "12%"
  },
  xAxis: {
    type: 'category',
    data: [],
    // X 轴文字样式
    axisLabel: {
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "乡镇牧草产值",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      name: '乡镇牧草产值',
      data: [],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#0BD9E9"
      },
    },
  ]
}

export const item_1_3 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    axisPointer: {
      type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
      label: {
        backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
      }
    },
    textStyle: {
      fontSize: getFontSize(18)
    }
  },
  grid: {
    top: "25%",
    left: "10%",
    right: "10%",
    bottom: "12%"
  },
  xAxis: {
    type: 'category',
    data: [],
    // X 轴文字样式
    axisLabel: {
      interval: 0,
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "鲜草销售均价",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      name: '鲜草销售均价',
      data: [],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#2362ED"
      },
    },
  ]
}

export const item_1_4 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  legend: {
    show: true,
    right: "2%",
    top: "2%",
    textStyle: {
      color: "#A4C1D0",
      fontSize: getFontSize(14)
    }
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    axisPointer: {
      type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
      label: {
        backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
      }
    },
    textStyle: {
      fontSize: getFontSize(18)
    }
    // formatter: "{c}万头"
  },
  grid: {
    top: "20%",
    left: "10%",
    right: "10%",
    bottom: "12%"
  },
  xAxis: {
    boundaryGap: true,
    type: 'category',
    data: [],
    // X 轴文字样式
    axisLabel: {
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "历年不同类型牧草产量",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      name: '加工草',
      data: [],
      type: 'bar',
      barWidth: "20%",
      itemStyle: {
        color: "#2362ED"
      },
    },
    {
      name: '鲜草',
      data: [],
      type: 'bar',
      barWidth: "20%",
      itemStyle: {
        color: "#0BD9E9"
      },
    },
  ]
}

export const item_1_5 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    axisPointer: {
      type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
      label: {
        backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
      }
    },
    textStyle: {
      fontSize: getFontSize(18)
    }
  },
  grid: {
    top: "20%",
    left: "10%",
    right: "10%",
    bottom: "12%"
  },
  xAxis: {
    type: 'category',
    data: [],
    // X 轴文字样式
    axisLabel: {
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "乡镇牧草产量",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      name: '乡镇牧草产量',
      data: [],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#2362ED"
      },
    },
  ]
}

export const item_1_6 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    axisPointer: {
      type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
      label: {
        backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
      }
    },
    textStyle: {
      fontSize: getFontSize(18)
    }
  },
  grid: {
    top: "25%",
    left: "10%",
    right: "10%",
    bottom: "12%"
  },
  xAxis: {
    type: 'category',
    data: [],
    // X 轴文字样式
    axisLabel: {
      interval: 0,
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "加工草销售均价",
      splitNumber: 4,
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      name: '加工草销售均价',
      data: [],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#0BD9E9"
      },
    },
  ]
}

export const item_1_7 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  legend: {
    show: true,
    right: "2%",
    top: "2%",
    textStyle: {
      color: "#A4C1D0",
      fontSize: getFontSize(14)
    },
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    textStyle: {
      fontSize: getFontSize(18)
    },
  },
  grid: {
    top: "20%",
    left: "11%",
    right: "10%",
    bottom: "12%"
  },
  xAxis: {
    type: 'category',
    data: [],
    boundaryGap: false,
    // X 轴文字样式
    axisLabel: {
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "历年不同类型牧草产值",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      stack: 'Total',
      name: '加工草',
      data: [],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
      color: '#1D5FF7',
      // symbol: 'circle', // 数据点符号
      symbolSize: 6, // 数据点大小
      // 线条样式
      lineStyle: {
        color: '#1D5FF7', // 曲线颜色
        width: 3, // 曲线宽度
        type: 'solid' // 实线
      },
      // 面积渐变填充
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0,
            color: 'rgba(29,95,247,0.5)' // 顶部颜色（较深）
          }, {
            offset: 1,
            color: 'rgba(29,95,247,0)' // 底部颜色（较浅，接近透明）
          }]
        }
      },
    },
    {
      stack: 'Total',
      name: '鲜草',
      data: [],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
      // symbol: 'circle', // 数据点符号
      symbolSize: 6, // 数据点大小
      color: '#0BD9E9',
      // 线条样式
      lineStyle: {
        color: '#0BD9E9', // 曲线颜色
        width: 3, // 曲线宽度
        type: 'solid' // 实线
      },
      // 面积渐变填充
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0,
            color: 'rgba(11,217,233,0.5)' // 顶部颜色（较深）
          }, {
            offset: 1,
            color: 'rgba(11,217,233,0)' // 底部颜色（较浅，接近透明）
          }]
        }
      },
    },
  ]
}

export const item_1_8 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    },
    // formatter: '{b}: {c}万'
  },
  grid: {
    left: '5%',
    right: '10%',
    bottom: '6%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'value',
    axisLine: {
      lineStyle: {
        color: '#999'
      }
    },
    axisTick: {
      show: false
    },
    axisLabel: {
      show: false,
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    splitLine: {
      show: false // 去掉x轴网格线
    }
  },
  yAxis: {
    data: [],
    type: 'category',
    axisLine: {
      show: false
    },
    axisTick: {
      show: false
    },
    axisLabel: {
      color: '#fff', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal', // 文字粗细
      padding: [0, 0, 0, -2], // [上, 右, 下, 左] padding
      inside: true,
    },
    z: 10,
    splitLine: {
      show: false // 去掉x轴网格线
    }
  },
  series: [
    {
      name: '主体加工量Top5',
      type: 'bar',
      data: [],
      itemStyle: {
        // color: function (params) {
        //   const colors = ['#5470c6', '#91cc75', '#fac858', '#ee6666'];
        //   return colors[params.dataIndex] || '#5470c6';
        // },
        color: "#6750AA",
        borderRadius: [1, 1, 1, 1]
      },
      label: {
        show: true,
        position: 'right',
        color: '#6750AA',
        fontSize: getFontSize(14),
        fontWeight: 'bold'
      },
      // barWidth: '50%'
    }
  ]
};

export const item_1_9 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  grid: {
    top: "0%",
    left: "0%",
    right: "0%",
    bottom: "0%"
  },
  tooltip: {
    trigger: 'item',
    formatter: function (params) {
      return `${params.marker} ${params.name}<br/>
              数值: ${params.value}<br/>
              占比: ${params.percent}%`;
    },
    textStyle: {
      fontSize: getFontSize(18)
    },
  },
  legend: {
    top: 'center',
    right: '10%',
    orient: "vertical",
    icon: 'circle',
    // 图例格式化 - 在名称后面添加数值和百分比
    formatter: function (name) {
      // 找到对应的数据项
      const item = item_1_9.series[0].data.find(d => d.name === name);
      if (item) {
        // 返回格式化文本：名称 + 数值 + 百分比，并加粗显示
        return `{name|${name}}  {value|${item.value} }`;
      }
      return name;
    },
    textStyle: {
      fontSize: getFontSize(12),
      rich: {
        name: {
          fontSize: getFontSize(14),
          fontWeight: 400,
          color: 'rgba(255,255,255,0.8)',
          padding: [0, getFontSize(20), 0, 0],
          width: 60,
        },
        value: {
          fontSize: getFontSize(16),
          fontWeight: 'bold',
          align: 'right',  // 右对齐
          color: '#ffffff',
          padding: [0, 0, 0, 0],
          width: 40,
        }
      }
    },
    // textStyle: {
    //   color: "#ffffff"
    // }
  },
  series: [
    {
      name: '全县牧草销售额结构',
      type: 'pie',
      radius: ['40%', '71%'],
      center: ["23%", '55%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 4,
        borderColor: 'rgba(255,255,255,0)',
        borderWidth: 2
      },
      padAngle: 2,
      label: {
        show: true,
        position: 'outer', // 标签位置在外部
        // alignTo: 'edge', // 对齐到边缘
        // // margin: 20, // 外边距
        // formatter: '{b}\n{c} ({d}%)', // 格式化显示内容
        formatter: '{b}\n{d}%', // 格式化显示内容
        color: '#ffffff', // 文字颜色
        fontSize: getFontSize(14),
        // fontWeight: 'normal',
        // textBorderColor: 'transparent'
      },
      labelLine: {
        show: true,
        // length: "2%",
        // length2: "2%",
        smooth: false,
        lineStyle: {
          width: 2
        }
      },
      emphasis: {
        label: {
          show: true,
          fontSize: getFontSize(14),
          fontWeight: 'bold',
          color: "#ffffff"
        }
      },
      data: [
        // {value: 1120, name: '干草', labelLine: {show: false}, label: {show: false}},
        // {value: 112, name: '鲜草', labelLine: {show: false}, label: {show: false}},
        // {value: 112, name: '青储', labelLine: {show: false}, label: {show: false}},
        // {value: 82, name: '其他'}
      ]
    }
  ]
}


export const item_4_1 = {
  tooltip: {
    trigger: 'item',
    textStyle: {
      fontSize: getFontSize(18)
    },
    // formatter: '{a} <br/>{b} : {c}%'
  },
  series: [
    {
      type: 'gauge',
      startAngle: 180,
      endAngle: 0,
      center: ['50%', '94%'],
      radius: '160%',
      min: 0,
      max: 10,
      splitNumber: 5,
      axisLine: {
        lineStyle: {
          width: getFontSize(10),
          color: [
            [0.33, '#0BD9E9'],
            [0.66, '#2362ED'],
            [1, '#F8C541'],
          ]
        }
      },
      pointer: {
        icon: 'path://M2090.36389,615.30999 L2090.36389,615.30999 C2091.48372,615.30999 2092.40383,616.194028 2092.44859,617.312956 L2096.90698,728.755929 C2097.05155,732.369577 2094.2393,735.416212 2090.62566,735.56078 C2090.53845,735.564269 2090.45117,735.566014 2090.36389,735.566014 L2090.36389,735.566014 C2086.74736,735.566014 2083.81557,732.63423 2083.81557,729.017692 C2083.81557,728.930412 2083.81732,728.84314 2083.82081,728.755929 L2088.2792,617.312956 C2088.32396,616.194028 2089.24407,615.30999 2090.36389,615.30999 Z',
        length: '70%',
        width: 10,
        offsetCenter: [0, '-5%'],
        itemStyle: {
          // color: 'auto'
          color: {
            type: 'linear',
            x: 0,    // 渐变起始点 x
            y: 0,    // 渐变起始点 y
            x2: 0,   // 渐变结束点 x
            y2: 1,   // 渐变结束点 y
            colorStops: [
              {
                offset: 0,
                color: '#2362ED' // 起始颜色（红色）
              }, {
                offset: 1,
                color: 'rgba(11,217,233,0.4)' // 结束颜色（绿色）
              }
            ]
          }
        }
      },
      axisTick: {
        // length: 12,
        lineStyle: {
          color: 'auto',
          width: 2
        }
      },
      splitLine: {
        // length: 20,
        lineStyle: {
          color: 'auto',
          // width: 5
        }
      },
      axisLabel: {
        color: '#A4C1D0',
        fontSize: getFontSize(14),
        distance: -45,
        rotate: 'tangential',
      },
      title: {
        show: false,
        offsetCenter: [0, '-10%'],
        color: '#fff', // 标题文字颜色设为白色
        fontWeight: 'bold', // 加粗
        textShadowColor: 'rgba(255, 255, 255, 0.8)', // 文字阴影颜色
        textShadowBlur: 10, // 阴影模糊程度（泛光效果）
        textShadowOffsetX: 0, // 阴影X轴偏移
        textShadowOffsetY: 0 // 阴影Y轴偏移
      },
      detail: {
        fontSize: getFontSize(30),
        offsetCenter: [0, '-35%'],
        valueAnimation: true,
        // color: 'inherit',
        color: '#fff', // 标题文字颜色设为白色
        fontWeight: 'bold', // 加粗
        textShadowColor: 'rgba(255, 255, 255, 0.8)', // 文字阴影颜色
        textShadowBlur: 10, // 阴影模糊程度（泛光效果）
        textShadowOffsetX: 0, // 阴影X轴偏移
        textShadowOffsetY: 0 // 阴影Y轴偏移
      },
      data: [
        {
          value: 7.01,
          name: '本年度草场承载量'
        }
      ]
    }
  ]
};


export const item_4_2 = {
  color: ["#2362ED", "#0BD9E9", "#6750AA"],
  grid: {
    top: "0%",
    left: "0%",
    right: "0%",
    bottom: "0%"
  },
  title: {
    text: '退化草场治理年度任务',
    show: false,
  },
  tooltip: {
    trigger: 'item',
    textStyle: {
      fontSize: getFontSize(18)
    },
    // formatter: '{a} <br/>{b} : {c}%'
  },
  legend: {
    show: true,
    right: "2%",
    top: "2%",
    textStyle: {
      color: "#A4C1D0",
      fontSize: getFontSize(14)
    },
  },
  series: [
    {
      name: '退化草场治理年度任务',
      type: 'funnel', // 保持为funnel类型
      // left: 'center',
      top: "20%",
      bottom: "2%",
      width: '46%',
      // min: 0,
      // max: 100,
      minSize: '50%', // 关键：设置最小大小为20%，形成梯形底部
      maxSize: '100%', // 最大大小为100%
      sort: 'descending', // 降序排列
      gap: 2,
      funnelAlign: 'center', // 对齐方式
      label: {
        show: true,
        // position: 'inside',
        color: '#fff', // 白色文字
        fontWeight: 'bold',
        fontSize: getFontSize(14),
        formatter: " {b} {c}万亩"
      },
      labelLine: {
        length: getFontSize(50),
        lineStyle: {
          width: getFontSize(2),
          type: 'dashed',
          cap: 'round'
        }
      },
      itemStyle: {
        borderColor: 'rgba(255,255,255,0)',
        borderWidth: 1
      },
      emphasis: {
        label: {
          fontSize: getFontSize(16),
          fontWeight: 'bold'
        }
      },
      data: [
        {value: 60, name: '计划完成'},
        {value: 40, name: '实际完成'},
        {value: 20, name: '达标完成'}
      ]
    }
  ]
};

export const item_4_3 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    axisPointer: {
      type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
      label: {
        backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
      }
    },
    textStyle: {
      fontSize: getFontSize(18)
    }
  },
  grid: {
    top: "20%",
    left: "10%",
    right: "10%",
    bottom: "20%"
  },
  xAxis: {
    type: 'category',
    data: ['2021', '2022', '2023', '2024', '2025'],
    // X 轴文字样式
    axisLabel: {
      rotate: 30, // 倾斜30度
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal', // 文字粗细
      margin: 10,
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "牧民生态补偿资金发放情况",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      name: '牧民生态补偿资金发放情况',
      data: [120, 200, 150, 80, 70],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#0BD9E9"
      },
    },
  ]
}

export const item_4_4 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    axisPointer: {
      type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
      label: {
        backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
      }
    },
    textStyle: {
      fontSize: getFontSize(18)
    }
  },
  grid: {
    top: "20%",
    left: "10%",
    right: "10%",
    bottom: "20%"
  },
  xAxis: {
    type: 'category',
    data: ['2021', '2022', '2023', '2024', '2025'],
    // X 轴文字样式
    axisLabel: {
      rotate: 30, // 倾斜30度
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal', // 文字粗细
      margin: 10,
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "乡镇草场承载量",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      name: '乡镇草场承载量',
      data: [120, 200, 150, 80, 70],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#2362ED"
      },
    },
  ]
}


export const item_4_5 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  legend: {
    show: true,
    right: "2%",
    top: "2%",
    textStyle: {
      color: "#A4C1D0",
      fontSize: getFontSize(14)
    },
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    axisPointer: {
      type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
      label: {
        backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
      }
    },
    textStyle: {
      fontSize: getFontSize(18)
    }
  },
  grid: {
    top: "20%",
    left: "10%",
    right: "10%",
    bottom: "12%"
  },
  xAxis: {
    type: 'category',
    data: ['2021', '2022', '2023', '2024', '2025'],
    // X 轴文字样式
    axisLabel: {
      // rotate: 30, // 倾斜30度
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal', // 文字粗细
      // margin: 10,
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "人工种植面积分布",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      stack: 'total',
      name: '本年新增',
      data: [120, 200, 150, 80, 70],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#2362ED"
      },
    },
    {
      stack: 'total',
      name: '本年减少',
      data: [120, 200, 150, 80, 70],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#0BD9E9"
      },
    },
  ]
}

export const item_4_6 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  grid: {
    top: "0%",
    left: "0%",
    right: "0%",
    bottom: "0%"
  },
  tooltip: {
    trigger: 'item',
    textStyle: {
      fontSize: getFontSize(18)
    },
  },
  legend: {
    top: 'center',
    right: '10%',
    orient: "vertical",
    icon: 'circle',
    // 图例格式化 - 在名称后面添加数值和百分比
    formatter: function (name) {
      // 找到对应的数据项
      const item = item_4_6.series[0].data.find(d => d.name === name);
      if (item) {
        // 返回格式化文本：名称 + 数值 + 百分比，并加粗显示
        return `{name|${name}}  {value|${item.value} }`;
      }
      return name;
    },
    textStyle: {
      fontSize: getFontSize(12),
      rich: {
        name: {
          fontSize: getFontSize(14),
          fontWeight: 400,
          color: 'rgba(255,255,255,0.8)',
          padding: [0, getFontSize(20), 0, 0],
          width: 40,
        },
        value: {
          fontSize: getFontSize(16),
          fontWeight: 'bold',
          align: 'right',  // 右对齐
          color: '#ffffff',
          padding: [0, 0, 0, 0],
          width: 40,
        }
      }
    },
  },
  series: [
    {
      name: '生态保护措施',
      type: 'pie',
      radius: ['40%', '76%'],
      center: ["34%", '55%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 4,
        borderColor: 'rgba(255,255,255,0)',
        borderWidth: 2
      },
      padAngle: 2,
      label: {
        show: true,
        position: 'outer', // 标签位置在外部
        // alignTo: 'edge', // 对齐到边缘
        // // margin: 20, // 外边距
        // formatter: '{b}\n{c} ({d}%)', // 格式化显示内容
        formatter: '{b}\n{d}%', // 格式化显示内容
        color: '#ffffff', // 文字颜色
        fontSize: getFontSize(14),
        // fontWeight: 'normal',
        // textBorderColor: 'transparent'
      },
      labelLine: {
        show: true,
        // length: "2%",
        // length2: "2%",
        smooth: false,
        lineStyle: {
          width: 2
        }
      },
      emphasis: {
        label: {
          show: true,
          fontSize: getFontSize(14),
          fontWeight: 'bold',
          color: "#ffffff"
        }
      },
      data: [
        {value: 112, name: '干草', labelLine: {show: false}, label: {show: false}},
        {value: 112, name: '鲜草', labelLine: {show: false}, label: {show: false}},
        {value: 112, name: '青储', labelLine: {show: false}, label: {show: false}},
        {value: 82, name: '其他'}
      ]
    }
  ]
}

export const item_4_7_sum = {
  value: 17 + 14
}
export const item_4_7 = {
  // grid: {
  //   top: "50%",
  //   left: "0%",
  //   right: "0%",
  //   bottom: "0%"
  // },
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  color: ['#53B997', '#F8C541'],
  tooltip: {
    show: true,
    // formatter: "{b} {c}"
  },
  series: [
    {
      left: 'center',    // 左边距
      // right: '0%',   // 右边距
      // top: 'center',     // 上边距
      bottom: '6%',  // 下边距
      width: '86%', // 宽度
      height: '50%',// 高度
      name: "乡镇草畜平衡达标率",
      type: 'treemap',
      // 完全隐藏面包屑导航
      breadcrumb: {
        show: false,
        height: 0 // 确保不占用空间
      },
      data: [
        {
          name: '已达标',
          value: 17,
        },
        {
          name: '未达标',
          value: 14
        },
      ],
      label: {
        position: ['0', '26%'],
        formatter: function (params) {
          return `{percentage|${parseFloat(String(params.value / item_4_7_sum.value * 100)).toFixed(2)}%}`
        },
        rich: {
          percentage: {
            fontSize: getFontSize(32),
            color: '#fff',
            fontFamily: "DIN,DIN Black, DIN Black",
            align: 'center',      // 水平居中
            verticalAlign: 'middle' // 垂直居中
          }
        }
      },
      // 添加边框和阴影效果
      itemStyle: {
        borderColor: 'rgba(255,255,255,0)',
        borderWidth: getFontSize(2),
        borderType: 'solid'
      }
    }
  ],
}


export const item_4_8 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  legend: {
    show: true,
    right: "2%",
    top: "2%",
    textStyle: {
      color: "#A4C1D0",
      fontSize: getFontSize(14)
    },
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    textStyle: {
      fontSize: getFontSize(18)
    },
  },
  grid: {
    top: "20%",
    left: "10%",
    right: "10%",
    bottom: "12%"
  },
  xAxis: {
    type: 'category',
    data: ['2021', '2022', '2023', '2024', '2025'],
    boundaryGap: false,
    // X 轴文字样式
    axisLabel: {
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    // X 轴线样式
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    // X 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      },
    }
  },
  yAxis: [
    {
      type: 'value',
      name: "优质牧草种植趋势",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // Y 轴线样式
      axisLine: {
        show: false,
      },
      // Y 轴刻度线样式
      axisTick: {
        show: false,
        lineStyle: {
          color: '#999'  // 刻度线颜色
        }
      }
    },
  ],
  series: [
    {
      stack: 'Total',
      name: '梦龙燕麦',
      data: [60, 70, 60, 100, 60],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
      // symbol: 'circle', // 数据点符号
      symbolSize: 6, // 数据点大小
      color: '#F8C541',
      // 线条样式
      lineStyle: {
        color: '#F8C541', // 曲线颜色
        width: 3, // 曲线宽度
        type: 'solid' // 实线
      },
      // 面积渐变填充
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0,
            color: 'rgba(248,197,65,0.3)' // 顶部颜色（较深）
          }, {
            offset: 1,
            color: 'rgba(248,197,65,0)' // 底部颜色（较浅，接近透明）
          }]
        }
      },
    },
    {
      stack: 'Total',
      name: '青田一号燕麦',
      data: [60, 70, 50, 100, 60],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
      color: '#FF9B47',
      // symbol: 'circle', // 数据点符号
      symbolSize: 6, // 数据点大小
      // 线条样式
      lineStyle: {
        color: '#FF9B47', // 曲线颜色
        width: 3, // 曲线宽度
        type: 'solid' // 实线
      },
      // 面积渐变填充
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0,
            color: 'rgba(255,155,71,0.3)' // 顶部颜色（较深）
          }, {
            offset: 1,
            color: 'rgba(255,155,71,0)' // 底部颜色（较浅，接近透明）
          }]
        }
      },
    },
  ]
}


export const item_4_9 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    },
    // formatter: '{b}: {c}万'
  },
  grid: {
    left: '5%',
    right: '4%',
    bottom: '0%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'value',
    axisLine: {
      lineStyle: {
        color: '#999'
      }
    },
    axisTick: {
      show: false
    },
    axisLabel: {
      show: false,
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    splitLine: {
      show: false // 去掉x轴网格线
    }
  },
  yAxis: {
    data: ['尼呷镇', '色须镇', '洛须镇', '虾扎镇', '温波镇'],
    type: 'category',
    axisLine: {
      show: false
    },
    axisTick: {
      show: false
    },
    axisLabel: {
      color: '#fff', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal', // 文字粗细
      padding: [0, 0, 0, -2], // [上, 右, 下, 左] padding
      inside: true,
    },
    z: 10,
    splitLine: {
      show: false // 去掉x轴网格线
    }
  },
  series: [
    {
      name: '鼠害治理成果Top5',
      type: 'bar',
      data: [230, 200, 180, 150, 120].sort((a, b) => (a - b)),
      itemStyle: {
        color: "#6750AA",
        borderRadius: [1, 1, 1, 1]
      },
      label: {
        show: true,
        position: 'right',
        color: '#6750AA',
        fontSize: getFontSize(14),
        fontWeight: 'bold'
      },
      // barWidth: '50%'
    }
  ]
};


export const item_3_2 = {
  grid: {
    top: "0%",
    left: "0%",
    right: "0%",
    bottom: "0%"
  },
  legend: {
    right: '8%',      // 距离右侧
    top: 'center',      // 垂直居中
    orient: 'vertical', // 垂直方向
    icon: 'circle',     // 圆形图标
    itemGap: 10,        // 图例项之间的间隔
    textStyle: {
      fontSize: getFontSize(14),
      color: '#ffffff',
    }
  },
  tooltip: {
    trigger: 'item',
    formatter: function (params) {
      return `${params.marker} ${params.name}<br/>
              数值: ${params.value}<br/>
              占比: ${params.percent}%`;
    },
    textStyle: {
      fontSize: getFontSize(18)
    },
  },
  series: [
    {
      name: '虫害分析',
      type: 'pie',
      radius: ["20%", "95%"],
      center: ['30%', 'center'],
      roseType: 'area',
      itemStyle: {
        borderRadius: 4
      },
      label: {
        show: true,
        formatter: '{b}\n{d}%', // 格式化显示内容
        color: '#ffffff', // 文字颜色
        fontSize: getFontSize(14),
        position: 'outside',
        alignTo: 'labelLine',
        bleedMargin: 5,
      },
      labelLine: {
        show: true,
        smooth: false,
        length: "2%",
        length2: "2%",
        lineStyle: {
          width: 2
        }
      },
      emphasis: {
        label: {
          show: true,
          fontSize: getFontSize(14),
          fontWeight: 'bold',
          color: "#ffffff"
        }
      },
      data: [
        // {value: 40, name: '草原毛虫', labelLine: {show: false}, label: {show: false}},
        // {value: 38, name: '西藏飞蝗', labelLine: {show: false}, label: {show: false}},
        // {value: 32, name: '蚜虫', labelLine: {show: false}, label: {show: false}},
        // {value: 30, name: '草地螟', labelLine: {show: false}, label: {show: false}},
        // {value: 28, name: '小地老虎', labelLine: {show: false}, label: {show: false}},
        // {value: 26, name: '黄地老虎'}
      ]
    }
  ]
};


export const item_3_3 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  title: {
    show: false,
    text: '农事活动月度统计对比',
    subtext: '当前农事 于 去年农事',
    left: 'center',
    textStyle: {
      fontSize: 18,
      color: '#333'
    }
  },
  tooltip: {
    trigger: 'item',
    formatter: function (params) {
      return `${params.seriesName}<br/>
              月份: ${params.data[0] + 1}月<br/>
              农事数量: ${params.data[1]}次<br/>
              具体活动: ${params.data[2] || '各类农事活动'}`;
    }
  },
  legend: {
    data: ['当前农事', '去年农事'],
    formatter: function (name) {
      // 计算每个系列的总和
      const seriesData = item_3_3.series.find(s => s.name === name).data;
      const total = seriesData.reduce((sum, item) => sum + item[1], 0);
      return `{name|${name}} {total|${total}} `;
    },
    show: true,
    right: "2%",
    top: "2%",
    textStyle: {
      color: "#A4C1D0",
      fontSize: getFontSize(14),
      rich: {
        name: {
          fontSize: getFontSize(16),
          fontWeight: 400,
          color: '#A4C1D0',
          padding: [0, 0, 0, 0]
        },
        total: {
          fontSize: getFontSize(16),
          fontWeight: 'bold',
          color: '#0BD9E9',
          padding: [0, 0, 0, 0]
        }
      }
    }
  },
  grid: {
    left: '3%',
    right: '7%',
    bottom: '4%',
    top: '30%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    name: '月份',
    nameTextStyle: {
      opacity: 0 // 完全透明
    },
    data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    // X 轴文字样式
    axisLabel: {
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal', // 文字粗细
      interval: 0
    },
    axisLine: {
      lineStyle: {
        color: 'rgba(29,95,247,0.3)', // 轴线颜色
        width: 1       // 轴线宽度
      }
    },
    axisTick: {
      show: false,
      alignWithLabel: true
    }
  },
  yAxis: {
    type: 'value',
    name: '农事数量（次）',
    splitNumber: 3,
    nameTextStyle: {
      show: false,
      color: 'rgba(164,193,208,0)', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    axisLine: {
      show: false, // 设置为 false 取消横向网格线
      lineStyle: {
        color: '#666'
      }
    },
    splitLine: {
      show: false,// 设置为 false 取消横向网格线
      lineStyle: {
        type: 'dashed',
        color: '#e0e0e0'
      }
    },
    axisLabel: {
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal' // 文字粗细
    },
    // Y 轴刻度线样式
    axisTick: {
      show: false,
      lineStyle: {
        color: '#999'  // 刻度线颜色
      }
    }
  },
  series: [
    {
      name: '当前农事',
      type: 'scatter',
      // symbolSize: function (data) {
      //   // 根据数量调整点的大小
      //   return Math.sqrt(data[1]) * 4;
      // },
      itemStyle: {
        color: '#2362ED',
        shadowBlur: 10,
        shadowColor: 'rgba(35,98,237,0.5)'
      },
      emphasis: {
        scale: true,
        itemStyle: {
          shadowBlur: 20,
          shadowColor: 'rgba(35,98,237,0.8)'
        }
      },
      data: [
        // [0, 15, '整地、施肥'],
        // [1, 8, '春耕准备'],
        // [2, 25, '播种、育苗'],
        // [3, 30, '田间管理'],
        // [4, 35, '除草、施肥'],
        // [5, 40, '病虫害防治'],
        // [6, 45, '灌溉、追肥'],
        // [7, 50, '收获前期'],
        // [8, 38, '秋收'],
        // [9, 28, '晾晒、储存'],
        // [10, 18, '秋耕'],
        // [11, 12, '冬季管理']
      ]
    },
    {
      name: '去年农事',
      type: 'scatter',
      // symbolSize: function (data) {
      //   return Math.sqrt(data[1]) * 4;
      // },
      itemStyle: {
        color: '#F6D54A',
        shadowBlur: 10,
        shadowColor: 'rgba(246,213,74,0.5)'
      },
      emphasis: {
        scale: true,
        itemStyle: {
          shadowBlur: 20,
          shadowColor: 'rgba(246,213,74,0.8)'
        }
      },
      data: [
        // [0, 12, '整地、施肥'],
        // [1, 6, '春耕准备'],
        // [2, 22, '播种、育苗'],
        // [3, 28, '田间管理'],
        // [4, 32, '除草、施肥'],
        // [5, 38, '病虫害防治'],
        // [6, 42, '灌溉、追肥'],
        // [7, 46, '收获前期'],
        // [8, 35, '秋收'],
        // [9, 25, '晾晒、储存'],
        // [10, 15, '秋耕'],
        // [11, 10, '冬季管理']
      ]
    }
  ]
};
