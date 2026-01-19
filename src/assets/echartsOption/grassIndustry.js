import {getFontSize} from "@/utils/em.js";

const fontSize = getFontSize(14);

// 图表配置项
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
    formatter: "{c}万"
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
      name: "产业概况",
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
      name: '产业概况',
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

export const leftItem2 = {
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
    formatter: '{b}: {c}万'
  },
  grid: {
    left: '6%',
    right: '16%',
    bottom: '6%',
    top: '12%',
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
      // barWidth: getFontSize(20)
      barMaxWidth: getFontSize(20)
    }
  ]
};

export const leftItem3 = {
  tooltip: {
    // trigger: 'axis',
    textStyle: {
      fontSize: getFontSize(18)
    }
  },
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  grid: {
    left: '0%',
    right: '0%',
    bottom: '0%',
    top: '0%',
  },
  color: ["rgba(188,213,84,0.8)", "rgba(87,111,214,0.8)"],
  series: {
    type: 'sunburst',
    data: [
      // {
      //   name: '牧草',
      //   children: [
      //     {
      //       name: '苜蓿',
      //       value: 15,
      //       children: [
      //         {
      //           name: '三得利紫花苜蓿',
      //           value: 2
      //         },
      //         {
      //           name: '‘青大 1 号’紫花苜蓿',
      //           value: 5,
      //           children: [
      //             {
      //               name: '青大',
      //               value: 2
      //             }
      //           ]
      //         },
      //         {
      //           name: '‘甘农 3 号’紫花苜蓿',
      //           value: 4
      //         }
      //       ]
      //     },
      //     {
      //       name: '燕麦',
      //       value: 10,
      //       children: [
      //         {
      //           name: '青引2',
      //           value: 5
      //         },
      //         {
      //           name: '青引1',
      //           value: 1
      //         }
      //       ]
      //     }
      //   ]
      // },
      // {
      //   name: '披碱草',
      //   children: [
      //     {
      //       name: '2',
      //       label: {
      //         show: false
      //       },
      //       children: [
      //         {
      //           name: '1',
      //           value: 1,
      //           label: {
      //             show: false
      //           }
      //         },
      //         {
      //           name: '石渠垂穗披碱草',
      //           value: 2
      //         }
      //       ]
      //     }
      //   ]
      // }
    ],
    radius: [0, '95%'], // 圆的大小
    center: ["center", "center"],
    label: {
      verticalAlign: "middle",
      rotate: 0, // radial
      // 字体样式配置
      fontSize: getFontSize(14),           // 字体大小
      color: 'rgba(255,255,255,0.8)',          // 字体颜色
      // fontWeight: 'normal',   // 字体粗细：normal、bold、bolder、lighter 或数字
      // fontFamily: 'Arial',    // 字体家族

      // 悬停状态
      emphasis: {
        fontWeight: 'bold',
        fontSize: getFontSize(16),           // 字体大小
        color: 'rgba(255,255,255,1)',
      },
      textStyle: {
        // 文字描边配置
        textBorderColor: 'rgba(0,0,0,0.6)',  // 描边颜色
        textBorderWidth: 1,       // 描边宽度
        textBorderType: 'solid',  // 描边类型：solid(实线), dashed(虚线), dotted(点线)
        // textShadowColor: 'rgba(0, 0, 0, 1)',  // 可选：添加阴影增强效果
        // textShadowBlur: 4,
        // textShadowOffsetX: 1,
        // textShadowOffsetY: 1
      }
    },
    itemStyle: {
      borderWidth: 2,
      borderColor: 'rgba(0,0,0,0)'
    }
  }
}

export const rightItem1 = {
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
    formatter: function (params) {
      let result = `${params[0].name}<br/>`;
      params.forEach(item => {
        const unit = '次';
        result += `${item.seriesName}: <strong>${item.value}</strong> ${unit}<br/>`;
      });
      return result;
    }
  },
  grid: {
    top: "20%",
    left: "18%",
    right: "10%",
    bottom: "20%"
  },
  xAxis: {
    type: 'category',
    data: ['气象预警', '病虫害预警', '土壤墒情预警'],
    // X 轴文字样式
    axisLabel: {
      interval: 0, // 强制显示所有标签
      color: '#A4C1D0', // 文字颜色
      fontSize: getFontSize(12),  // 文字大小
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
      name: "监测",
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
      name: '重点区域灾害监测',
      data: [],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#E83F24"
      },
    },
  ]
}

export const rightItem2 = {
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
    }
  },
  legend: {
    top: 'center',
    right: '4%',
    orient: "vertical",
    icon: 'circle',
    // 图例格式化 - 在名称后面添加数值和百分比
    formatter: function (name) {
      // 找到对应的数据项
      const item = rightItem2.series[0].data.find(d => d.name === name);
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
    // textStyle: {
    //   color: "#ffffff"
    // }
  },
  series: [
    {
      name: '牧草加工分析',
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

export let rightItem3_sum = {
  value: 1544.50 + 641.82 + 85
}
export const rightItem3 = {
  dataZoom: {
    type: 'inside',
    // 禁用鼠标滚轮
    zoomOnMouseWheel: false
  },
  color: ['#228B22', '#e7a434', '#2362ED'],
  tooltip: {
    show: true,
    formatter: "{b} {c} 万亩",
    textStyle: {
      fontSize: getFontSize(14)
    }
  },
  series: [
    {
      type: 'treemap',
      roam: false,  // 关键配置：禁用所有交互（包括缩放和拖动）
      // 完全隐藏面包屑导航
      breadcrumb: {
        show: false,
        height: 0 // 确保不占用空间
      },
      data: [
        // {
        //   name: '补种面积',
        //   value: 85,
        //   // itemStyle: {
        //   //   color: "#53B997"
        //   // }
        // },
        // {
        //   name: '退化面积',
        //   value: 641.82
        // },
        // {
        //   name: '未退化面积',
        //   value: 1544.50,
        // }
      ],
      label: {
        position: ['6%', '8%'],
        formatter: function (params) {
          const percentage = parseFloat(String(params.value / rightItem3_sum.value * 100)).toFixed(2);
          if (percentage < 40) return ''
          return `{name|${params.name}}\n{mu|${params.value}万亩}\n{percentage|${percentage}%}`
        },
        rich: {
          name: {
            fontSize: getFontSize(20),
            color: '#fff',
          },
          mu: {
            fontSize: getFontSize(20),
            color: '#fff',
            lineHeight: getFontSize(30),
            fontWeight: 'bold',
          },
          percentage: {
            fontSize: getFontSize(20),
            color: '#fff',
          }
        }
      }
    }
  ],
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
    formatter: function (params) {
      return `${params.marker} ${params.name}<br/>
              数值: ${params.value}<br/>
              占比: ${params.percent}%`;
    }
  },
  legend: {
    height: '100%',           // 限制容器高度
    type: 'scroll',          // 启用滚动
    top: 'center',
    right: '0%',
    orient: "vertical",
    icon: 'circle',
    itemGap: 6,// 图例项之间的间距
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
          padding: [0, 0, 0, 0],
          width: 140,
          align: 'left', 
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
      name: '基地牧草产量分析',
      type: 'pie',
      radius: ['40%', '70%'],
      center: ["23%", '50%'],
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
        // {value: 112, name: '基地1', labelLine: {show: false}, label: {show: false}},
        // {value: 112, name: '基地2', labelLine: {show: false}, label: {show: false}},
        // {value: 82, name: '基地3'}
      ]
    }
  ]
}
// 有些 button 需要
export const mocaoListButton = [
  {
    txt: '产值',
    index: 0
  },
  {
    txt: '产量',
    index: 1
  },
  {
    txt: '面积',
    index: 2
  },
]

export const xinagzhengListButton = [
  {
    txt: '产值',
    index: 0,
    sortKey: "annual_output_value"
  },
  {
    txt: '产量',
    index: 1,
    sortKey: "annual_yield"
  },
  {
    txt: '面积',
    index: 2,
    sortKey: "grass_planting_area"
  },
]

export const zhogndianListButton = [
  {
    txt: '今日',
    index: 0
  },
  {
    txt: '本年',
    index: 1
  },
]

// 牧草概览列表字段
export const grassOverviewKyeList = [
  {
    txt: "牧草品种数量(种)",
    value: 0,
    key: "grass_variety_count",
  },
  {
    txt: "牧草种植主体(家)",
    value: 0,
    key: "grass_planting_subject_count"
  },

  {
    txt: "天然牧草面积(万亩)",
    value: 0,
    key: "natural_grass_area"
  },

  {
    txt: "人工牧草面积(万亩)",
    value: 0,
    key: "artificial_grass_area"
  },

  {
    txt: "接入物联网设备(套)",
    value: 0,
    key: "iot_device_count"
  },
]

export const grassOverviewKyes = [
  'grass_variety_count',
  'grass_planting_subject_count',
  'natural_grass_area',
  'artificial_grass_area',
  'iot_device_count',
]
