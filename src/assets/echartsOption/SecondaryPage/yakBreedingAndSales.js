// 二级页面的 echarts 配置
import {getFontSize} from "@/utils/em.js";

const fontSize = getFontSize(14);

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
    textStyle: {
      fontSize: getFontSize(18)
    },
  },
  legend: {
    top: 'center',
    right: '0%',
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
          padding: [0, getFontSize(20), 0, 0]
        },
        value: {
          fontSize: getFontSize(18),
          fontWeight: 'bold',
          align: 'right',  // 右对齐
          color: '#ffffff',
          padding: [0, 0, 0, 0],
        }
      }
    },
    // textStyle: {
    //   color: "#ffffff"
    // }
  },
  series: [
    {
      name: '牦牛近一年年均存栏分析',
      type: 'pie',
      radius: ['40%', '76%'],
      center: ["40%", '55%'],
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
    top: "20%",
    left: "18%",
    right: "10%",
    bottom: "20%"
  },
  xAxis: {
    type: 'category',
    data: [],
    // X 轴文字样式
    axisLabel: {
      interval:0,
      width: getFontSize(60),
      overflow: 'break',  // 截断方式：truncate, break, breakAll
      ellipsis: '...' ,       // 截断后显示的符号
      rotate:0,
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
      name: "乡镇牦牛养殖户数量分析",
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
      name: '乡镇牦牛养殖户数量分析',
      data: [],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#2362ED"
      },
    },
  ]
}

export const item_3 = {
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
    left: "12%",
    right: "10%",
    bottom: "20%"
  },
  xAxis: {
    boundaryGap: true,
    type: 'category',
    data: [],
    // X 轴文字样式
    axisLabel: {
      interval:0,
      width: getFontSize(60),
      overflow: 'truncate',  // 截断方式：truncate, break, breakAll
      ellipsis: '...' ,       // 截断后显示的符号
      rotate:0,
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
      name: '年出栏',
      data: [],
      type: 'bar',
      barWidth: "20%",
      itemStyle: {
        color: "#2362ED"
      },
    },
    {
      name: '年均存栏',
      data: [],
      type: 'bar',
      barWidth: "20%",
      itemStyle: {
        color: "#0BD9E9"
      },
    },
  ]
}

export const item_4 = {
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
    right: '14%',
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
      name: '乡镇产值',
      type: 'bar',
      data: [],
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
      name: '牦牛近一年入栏结构分析',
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
        length: "2%",
        length2: "2%",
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
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    },
    // formatter: '{b}: {c}万'
  },
  grid: {
    left: '5%',
    right: '14%',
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
      name: '鼠害治理成果Top5',
      type: 'bar',
      data: [],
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

export const item_7 = {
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
    top: "20%",
    left: "15%",
    right: "10%",
    bottom: "20%"
  },
  xAxis: {
    type: 'category',
    data: [],
    // X 轴文字样式
    axisLabel: {
      interval:0,
      width: getFontSize(60),
      overflow: 'truncate',  // 截断方式：truncate, break, breakAll
      ellipsis: '...' ,       // 截断后显示的符号
      rotate:0,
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
      name: "养殖企业年均收益分析",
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
      name: '养殖企业年均收益分析',
      data: [],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#2362ED"
      },
    },
  ]
}

export const item_8 = {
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
    left: '10%',
    right: '14%',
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
      fontSize: fontSize,  // 文字大小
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
      fontSize: fontSize,  // 文字大小
      fontWeight: 'normal', // 文字粗细
      padding: [0, 20, 0, 0] // [上, 右, 下, 左] padding
    },
    splitLine: {
      show: false // 去掉x轴网格线
    }
  },
  series: [
    {
      name: '乡镇存栏排行',
      type: 'bar',
      data: [],
      itemStyle: {
        // color: function (params) {
        //   const colors = ['#5470c6', '#91cc75', '#fac858', '#ee6666'];
        //   return colors[params.dataIndex] || '#5470c6';
        // },
        color: "#376DF7",
        borderRadius: [1, 1, 1, 1]
      },
      label: {
        show: true,
        position: 'right',
        color: '#376DF7',
        fontSize: fontSize,
        fontWeight: 'bold'
      },
      // barWidth: '50%'
    }
  ]
};

export const item_9 = {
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
    show: false,
    top: 'center',
    right: '10%',
    orient: "vertical",
    icon: 'circle',
    // 图例格式化 - 在名称后面添加数值和百分比
    formatter: function (name) {
      // 找到对应的数据项
      const item = item_9.series[0].data.find(d => d.name === name);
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
      name: '牦牛年出栏结构分析',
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
        // alignTo: 'edge', // 标签统一对齐到边缘
        // margin: 20,      // 标签与饼图的间距
        edgeDistance: '10%', // 标签与边缘的距离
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
        length: "2%",
        length2: "2%",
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

export const item_10 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    // axisPointer: {
    //   type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
    //   label: {
    //     backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
    //   }
    // },
    // formatter: "{c}万元"
  },
  grid: {
    top: "30%",
    left: "15%",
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
      fontSize: fontSize,  // 文字大小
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
      name: "养殖户年均收益分析",
      nameTextStyle: {
        show: false,
        color: 'rgba(164,193,208,0)', // 文字颜色
        fontSize: fontSize,  // 文字大小
        fontWeight: 'normal' // 文字粗细
      },
      // 取消纵向网格线（Y轴的网格线就是横向的）
      splitLine: {
        show: false // 设置为 false 取消横向网格线
      },
      axisLabel: {
        color: '#A4C1D0', // 文字颜色
        fontSize: fontSize,  // 文字大小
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
      name: '养殖户年均收益分析',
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
            color: 'rgba(11,217,233,0)' // 底部颜色（较浅，接近透明）
          }]
        }
      },
    }
  ]
}


export const item_11 = {
  // grid: [
  //   {left: '5%', top: '10%', width: '30%', height: '70%'},
  //   {left: '35%', top: '10%', width: '30%', height: '70%'},
  //   {left: '65%', top: '10%', width: '30%', height: '70%'}
  // ],

  tooltip: {
    show: false,
    trigger: 'item',
    textStyle: {
      fontSize: getFontSize(16),
      fontWeight: 'bold',
    }
  },
  series: [
    {
      type: 'liquidFill',
      data: [0.6],
      radius: '50%',
      center: ['20%', 'center'],
      color: [{
        type: 'linear',
        x: 0,
        y: 0,
        x2: 0,
        y2: 1,
        colorStops: [{
          offset: 0,
          color: '#4fc3f7'
        }, {
          offset: 1,
          color: '#01579b'
        }]
      }],
      amplitude: 6,
      waveLength: '70%',
      shape: 'circle',
      outline: {
        show: true,
        borderDistance: 5,
        itemStyle: {
          borderColor: '#4fc3f7',
          borderWidth: 3,
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 0.3)'
        }
      },
      backgroundStyle: {
        color: 'rgba(255, 255, 255, 0.05)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1
      },
      label: {
        show: true,
        color: '#fff',
        fontSize: getFontSize(24),
        fontWeight: 'bold',
        formatter: '1620'
      },
      tooltip: {
        show: true,
        formatter: '1620',
      },
      gridIndex: 0
    },
    {
      type: 'liquidFill',
      data: [0.6],
      radius: '50%',
      center: ['50%', 'center'],
      color: [{
        type: 'linear',
        x: 0,
        y: 0,
        x2: 0,
        y2: 1,
        colorStops: [{
          offset: 0,
          color: '#4db6ac'
        }, {
          offset: 1,
          color: '#004d40'
        }]
      }],
      amplitude: 6,
      waveLength: '70%',
      shape: 'circle',
      outline: {
        show: true,
        borderDistance: 5,
        itemStyle: {
          borderColor: '#4db6ac',
          borderWidth: 3,
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 0.3)'
        }
      },
      backgroundStyle: {
        color: 'rgba(255, 255, 255, 0.05)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1
      },
      label: {
        show: true,
        color: '#fff',
        fontSize: getFontSize(24),
        fontWeight: 'bold',
        formatter: '1120'
      },
      tooltip: {
        show: true,
        formatter: '1620',
      },
      gridIndex: 1
    },
    {
      type: 'liquidFill',
      data: [0.6],
      radius: '50%',
      center: ['82%', 'center'],
      color: [{
        type: 'linear',
        x: 0,
        y: 0,
        x2: 0,
        y2: 1,
        colorStops: [{
          offset: 0,
          color: '#ff8a65'
        }, {
          offset: 1,
          color: '#bf360c'
        }]
      }],
      amplitude: 6,
      waveLength: '70%',
      shape: 'circle',
      outline: {
        show: true,
        borderDistance: 5,
        itemStyle: {
          borderColor: '#ff8a65',
          borderWidth: 3,
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 0.3)'
        }
      },
      backgroundStyle: {
        color: 'rgba(255, 255, 255, 0.05)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1
      },
      label: {
        show: true,
        color: '#fff',
        fontSize: getFontSize(24),
        fontWeight: 'bold',
        formatter: '620'
      },
      tooltip: {
        show: true,
        formatter: '1620',
      },
      gridIndex: 2
    }
  ],
  title: [
    {
      text: '饲料及补饲成本',
      textStyle: {
        color: '#fff',
        fontSize: getFontSize(14),
        fontWeight: 'bold'
      },
      left: '17.5%',
      top: '85%',
      textAlign: 'center'
    },
    {
      text: '疫苗及医疗',
      textStyle: {
        color: '#fff',
        fontSize: getFontSize(14),
        fontWeight: 'bold'
      },
      left: '50%',
      top: '85%',
      textAlign: 'center'
    },
    {
      text: '人工与其他成本',
      textStyle: {
        color: '#fff',
        fontSize: getFontSize(14),
        fontWeight: 'bold'
      },
      left: '82.5%',
      top: '85%',
      textAlign: 'center'
    }
  ]
};
