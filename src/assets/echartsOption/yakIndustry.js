import { getFontSize } from "@/utils/em.js";

const fontSize = getFontSize(14);

export const leftItem1 = {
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
    formatter: "{c}万元"
  },
  grid: {
    top: "20%",
    left: "15%",
    right: "10%",
    bottom: "20%"
  },
  xAxis: {
    type: 'category',
    data: ['2021', '2022', '2023', '2024', '2025'],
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
      name: "历年产值变化",
      splitNumber: 2,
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
      name: '历年产值变化',
      data: [],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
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
    }
  ]
}

export const leftItem2 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  legend: {
    itemWidth: getFontSize(7),
    itemHeight: getFontSize(7),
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
    // formatter: "{c}万头"
  },
  grid: {
    top: "20%",
    left: "18%",
    right: "10%",
    bottom: "20%"
  },
  xAxis: {
    boundaryGap: true,
    type: 'category',
    data: ['2021', '2022', '2023', '2024', '2025'],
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
      name: "历年均存栏/出栏",
      splitNumber: 3,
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

export const leftItem3 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  legend: {
    itemWidth: getFontSize(17),
    itemHeight: getFontSize(7),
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
    // axisPointer: {
    //   type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
    //   label: {
    //     backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
    //   }
    // },
    // formatter: "{c}%",
    formatter: function (params) {
      // 格式化 tooltip 显示内容，在数值后面添加 %
      let result = params[0].name + '<br>';
      params.forEach(function (item) {
        result += item.marker + ' ' + item.seriesName + ': ' + item.value + '%<br>';
      });
      return result;
    },
    feature: {
      saveAsImage: {}
    }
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
      name: "历年育种成效",
      splitNumber: 3,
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
      color: '#1D5FF7',
      stack: 'Total',
      name: '产犊率',
      data: [],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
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
      color: '#0BD9E9',
      stack: 'Total',
      name: '良种覆盖率',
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

export const leftItem4 = {
  dataZoom: {
    type: 'inside',
    zoomOnMouseWheel: false
  },
  tooltip: {
    trigger: 'axis',
    // formatter: "{c}万元"
  },
  legend: {
    itemWidth: getFontSize(7),
    itemHeight: getFontSize(7),
    show: true,
    right: "2%",
    top: "2%",
    // color:["#1D5FF7","#0BD9E9","#13CE66","#FF9B47"],
    textStyle: {
      color: "#A4C1D0",
      fontSize: fontSize
    },
  },
  grid: [
    // 第一个 grid：柱状图区域（左右留白）
    {
      top: "20%",
      left: "13%",
      right: "10%",
      bottom: "20%"
    },
    // 第二个 grid：折线图区域（左右不留白）
    {
      top: "20%",
      left: "13%",
      right: "0%",
      bottom: "20%"
    }
  ],
  xAxis: [
    {
      boundaryGap: true,
      type: 'category',
      data: [],
      gridIndex: 0, // 对应第一个 grid
      axisLabel: {
        color: '#A4C1D0',
        fontSize: fontSize,
        fontWeight: 'normal'
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(29,95,247,0.3)',
          width: 1
        }
      },
      axisTick: {
        show: false
      }
    },
    {
      boundaryGap: true,
      type: 'category',
      data: [],
      gridIndex: 1, // 对应第二个 grid
      show: false // 隐藏第二个 x 轴
    }
  ],
  yAxis: [
    {
      type: 'value',
      name: "成本",
      splitNumber: 4,
      gridIndex: 0, // 对应第一个 grid
      nameTextStyle: {
        color: 'rgba(164,193,208,0)',
        fontSize: fontSize,
        fontWeight: 'normal',
        show: false
      },
      splitLine: { show: false },
      axisLabel: {
        color: '#A4C1D0',
        fontSize: fontSize,
        fontWeight: 'normal'
      },
      axisLine: { show: false },
      axisTick: { show: false }
    },
    // {
    //   type: 'value',
    //   name: "出栏效益",
    //   gridIndex: 1, // 对应第二个 grid
    //   nameTextStyle: {
    //     color: 'rgba(164,193,208,0)',
    //     fontSize: fontSize,
    //     fontWeight: 'normal',
    //     show: false
    //   },
    //   splitLine: {show: false},
    //   axisLabel: {
    //     color: '#A4C1D0',
    //     fontSize: fontSize,
    //     fontWeight: 'normal',
    //     formatter: '{value}%',
    //   },
    //   axisLine: {show: false},
    //   axisTick: {show: false}
    // }
  ],
  series: [
    {
      name: '饲料',
      type: 'bar',
      xAxisIndex: 0,
      yAxisIndex: 0,
      data: [],
      itemStyle: { color: '#1D5FF7' },
      barWidth: '15%'
    },
    {
      name: '疫苗',
      type: 'bar',
      xAxisIndex: 0,
      yAxisIndex: 0,
      data: [],
      itemStyle: { color: '#0BD9E9' },
      barWidth: '15%'
    },
    {
      name: '人工',
      type: 'bar',
      xAxisIndex: 0,
      yAxisIndex: 0,
      data: [],
      itemStyle: { color: '#13CE66' },
      barWidth: '15%'
    },
    {
      name: '出栏效益',
      type: 'line',
      // xAxisIndex: 1, // 使用第二个 x 轴
      // yAxisIndex: 1, // 使用第二个 y 轴
      data: [],
      smooth: true,
      symbol: 'none',
      lineStyle: {
        color: '#FF9B47',
        width: 3
      },
      itemStyle: { color: '#FF9B47' },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [{
            offset: 0, color: 'rgba(255,155,71,0.2)'
          }, {
            offset: 1, color: 'rgba(255,155,71,0.2)'
          }]
        }
      }
    }
  ]
}

export const rightItem1 = {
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
    formatter: "{c} 元/公斤"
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
      name: "市场价格走势",
      splitNumber: 3,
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
      name: '牦牛近12个月市场价格走势',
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

export const rightItem2 = {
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
    formatter: '{b}: {c}'
  },
  grid: {
    left: '8%',
    right: '8%',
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
      padding: [0, 2, 0, 0] // [上, 右, 下, 左] padding
    },
    splitLine: {
      show: false // 去掉x轴网格线
    }
  },
  series: [
    {
      name: '乡镇产业概况',
      type: 'bar',
      data: [],
      itemStyle: {
        // color: function (params) {
        //   const colors = ['#5470c6', '#91cc75', '#fac858', '#ee6666'];
        //   return colors[params.dataIndex] || '#5470c6';
        // },
        color: "#0BD9E9",
        borderRadius: [1, 1, 1, 1]
      },
      label: {
        show: true,
        position: 'right',
        color: '#0BD9E9',
        fontSize: fontSize,
        fontWeight: 'bold'
      },
      // barWidth: '50%'
      barWidth: getFontSize(20)
    }
  ]
};

export const rightItem3 = {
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
    formatter: "{c} 吨"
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
      name: "历年产值变化",
      splitNumber: 3,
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
      name: '历年产值变化',
      data: [],
      type: 'line',
      smooth: true, // 平滑曲线
      symbol: 'none',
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
    }
  ]
}

export const rightItem4 = {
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
    formatter: function(params) {
      return `${params.marker} ${params.name}<br/>
              数值: ${params.value}<br/>
              占比: ${params.percent}%`;
    }
  },
  legend: {
    top: 'center',
    right: '0%',
    orient: "vertical",
    icon: 'circle',
    // ↓↓↓↓↓ 修改/添加这几行 ↓↓↓↓↓
    type: 'scroll',  // 启用滚动
    pageIconColor: '#fff',  // 翻页按钮颜色
    pageIconInactiveColor: '#888',  // 翻页按钮禁用颜色
    pageIconSize: 10,  // 翻页按钮大小
    pageButtonItemGap: 2,  // 翻页按钮间距
    // 图例格式化 - 在名称后面添加数值和百分比
    formatter: function (name) {
      // 找到对应的数据项
      const item = rightItem4.series[0].data.find(d => d.name === name);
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
          width: 50,
        }
      }
    },
    // textStyle: {
    //   color: "#ffffff"
    // }
  },
  series: [
    {
      name: '牦牛加工结构',
      type: 'pie',
      radius: ['40%', '76%'],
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
        // { value: 0, name: '牦牛肉干', labelLine: { show: false }, label: { show: false } },
        // { value: 0, name: '鲜牦牛肉', labelLine: { show: false }, label: { show: false } },
        // { value: 0, name: '其他', labelLine: { show: false }, label: { show: false } },
      ]
    }
  ]
}

// 耗牛产业概览列表字段
export const cattleConsumptionOverviewKyeList = [
  {
    txt: "牦牛年存栏(万头)",
    value: 0,
    key: "yak_stock",
  },
  {
    txt: "牦牛年出栏(万头)",
    value: 0,
    key: "yak_slaughter"
  },

  {
    txt: "年度总产值(万元)",
    value: 0,
    key: "annual_output_value"
  },

  {
    txt: "牧民人均养殖增收(万元)",
    value: 0,
    key: "herder_avg_income_increase"
  },

  {
    txt: "产业带动就业人数(万人)",
    value: 0,
    key: "employment_driven_population"
  },
]

export const cattleConsumptionOverviewKeys = [
  'yak_stock',
  'yak_slaughter',
  'annual_output_value',
  'herder_avg_income_increase',
  'employment_driven_population',
]
export const cowListButton = [
  {
    txt: '活牛',
    index: 0
  },
  {
    txt: '牛肉',
    index: 1
  },
  {
    txt: '牛奶',
    index: 2
  },
]

