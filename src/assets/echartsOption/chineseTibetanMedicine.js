// 农特产品
import { getFontSize } from "@/utils/em.js";

const fontSize = getFontSize(14);
export const leftItem2 = {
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
    // formatter: "{c} 万元"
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
      name: "历年产值变化",
      splitNumber: 4,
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

export const leftItem3 = {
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
    show: true,
    top: 'center',
    right: '0%',
    orient: "vertical",
    icon: 'circle',
    // 图例格式化 - 在名称后面添加数值和百分比
    formatter: function (name) {
      // 找到对应的数据项
      const item = leftItem3.series[0].data.find(d => d.name === name);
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
      name: '中藏药品类产值分析',
      type: 'pie',
      radius: ['40%', '70%'],
      center: ["26%", 'center'],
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
        // length: "2%",
        // length2: "2%",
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
        { value: 0, name: '其他', labelLine: { show: true }, label: { show: true } },
      ]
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
    // formatter: "{c} 万元"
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
      name: "牧民种采趋势分析",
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
      name: '牧民种采趋势分析',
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
    trigger: 'axis', // 触发类型：'axis' 坐标轴触发，'item' 数据项触发
    axisPointer: {
      type: 'cross', // 指示器类型：'line' 直线，'shadow' 阴影，'cross' 十字准星
      label: {
        backgroundColor: '#6a7985' // 坐标轴指示器文本标签背景色
      }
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
    bottom: "30%"
  },
  xAxis: {
    type: 'category',
    data: [],
    // X 轴文字样式
    axisLabel: {
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal', // 文字粗细
      formatter: function(value) {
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
      name: "均收入",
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
      name: '乡镇牧民种采户均收入',
      data: [],
      type: 'bar',
      // barWidth: "30%",
      itemStyle: {
        color: "#6750AA"
      },
    },
  ]
}

export const bottomItem1 = {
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
    }
  },
  grid: {
    top: "10%",
    left: "6%",
    right: "6%",
    bottom: "35%"
  },
  xAxis: {
    type: 'category',
    data: [],
    // X 轴文字样式
    axisLabel: {
      interval:0,
      rotate:0,
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(14),  // 文字大小
      fontWeight: 'normal', // 文字粗细
      formatter: function(value) {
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
      name: "产值分析",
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
      name: '乡镇产值分析',
      data: [],
      type: 'bar',
      // barWidth: "30%",
      itemStyle: {
        color: "#2362ED"
      },
    },
  ]
}

export const rightItem3_data = [
  {
    value: [4200, 3000, 20000, 35000, 50000, 18000],
    name: '去年',
    areaStyle: {
      color: {
        type: 'radial', // 径向渐变
        x: 0.5, // 渐变中心点 x 坐标 (0-1)
        y: 0.5, // 渐变中心点 y 坐标 (0-1)
        r: 0.8, // 渐变半径 (0-1)
        colorStops: [{
          offset: 0, color: 'rgba(84, 112, 198, 0)' // 中心颜色
        }, {
          offset: 1, color: 'rgba(84, 112, 198, 1)' // 边缘颜色
        }]
      }
    }
  },
  {
    show: false,
    value: [5000, 14000, 28000, 26000, 42000, 21000],
    name: '今年',
    areaStyle: {
      color: {
        type: 'radial', // 径向渐变
        x: 0.5, // 渐变中心点 x 坐标 (0-1)
        y: 0.5, // 渐变中心点 y 坐标 (0-1)
        r: 1, // 渐变半径 (0-1)
        colorStops: [{
          offset: 0, color: 'rgba(11,217,233,0)' // 中心颜色
        }, {
          offset: 1, color: 'rgba(11,217,233,0.8)' // 边缘颜色
        }]
      }
    }
  }
]
export const rightItem3 = {
  color: ["#1D5FF7", "#0BD9E9"],
  tooltip: { // 提示框配置
    trigger: 'item' // 触发类型
  },
  title: {
    text: '销售渠道分析',
    show: false,
  },
  legend: {
    // data: ['去年', '今年'],
    itemWidth: getFontSize(7),
    itemHeight: getFontSize(7),
    right: "0%",
    top: "0%",
    textStyle: {
      fontSize: getFontSize(12),
      fontWeight: 400,
      color: '#ffffff',
    }
  },
  grid: { // 网格配置
    left: '0',
    top: "0",
    right: '0',
    bottom: '0%',
    containLabel: false
  },
  radar: {
    shape: 'circle',
    indicator: [
      { name: '电商', },
      { name: '直播', },
      { name: '市场', },
      { name: '展会', },
      { name: '收购', },
      { name: '博览会', }
    ],
    center: ['center', 'center'], // 雷达图位置，默认居中
    radius: '70%', // 雷达图半径
    // 坐标轴轴线标签样式
    axisLabel: {
      show: false,              // 是否显示刻度标签
      color: '#999',           // 刻度标签颜色
      fontSize: 10,            // 刻度标签字体大小
      fontWeight: 'normal',    // 刻度标签字体粗细
      fontFamily: 'Arial'
    },
    // 指示器名称样式
    axisName: {
      color: '#BBBBBB',           // 指示器名称颜色
      fontSize: getFontSize(14),            // 指示器名称字体大小
      fontWeight: '600',       // 指示器名称字体粗细
      fontFamily: 'Microsoft YaHei',
      backgroundColor: 'transparent',
      borderColor: 'transparent',
      borderWidth: 0,
      borderRadius: 3,
      padding: [0, 0],
    },
    axisNameGap: 8,
    splitLine: {
      lineStyle: {
        color: "rgba(255,255,255,0.2)"
      }
    },
    splitArea: {
      show: true,
      areaStyle: {
        // 颜色数组，ECharts 会交替使用这些颜色
        color: [
          'rgba(255, 0, 0, 0)',     // 第1环 - 红色
          'rgba(29,91,247,0.2)',     // 第2环 - 绿色
          'rgba(255, 0, 0, 0)',     // 第3环 - 红色
          'rgba(29,95,247,0.2)',      // 第4环 - 绿色
          'rgba(29,95,247,0.2)'      // 第5环 - 绿色
        ]
      }
    },
    axisLine: {
      lineStyle: {
        color: 'rgba(255,255,255,0.2)'
      }
    }
  },
  series: [
    {
      name: '去年今年',
      type: 'radar',
      symbol: 'none',
      data: [
        {
          value: [],
          name: '去年',
          areaStyle: {
            color: {
              type: 'radial', // 径向渐变
              x: 0.5, // 渐变中心点 x 坐标 (0-1)
              y: 0.5, // 渐变中心点 y 坐标 (0-1)
              r: 0.8, // 渐变半径 (0-1)
              colorStops: [{
                offset: 0, color: 'rgba(84, 112, 198, 0)' // 中心颜色
              }, {
                offset: 1, color: 'rgba(84, 112, 198, 1)' // 边缘颜色
              }]
            }
          }
        },
        {
          show: false,
          value: [],
          name: '今年',
          areaStyle: {
            color: {
              type: 'radial', // 径向渐变
              x: 0.5, // 渐变中心点 x 坐标 (0-1)
              y: 0.5, // 渐变中心点 y 坐标 (0-1)
              r: 1, // 渐变半径 (0-1)
              colorStops: [{
                offset: 0, color: 'rgba(11,217,233,0)' // 中心颜色
              }, {
                offset: 1, color: 'rgba(11,217,233,0.8)' // 边缘颜色
              }]
            }
          }
        }
      ]
    }
  ]
}
