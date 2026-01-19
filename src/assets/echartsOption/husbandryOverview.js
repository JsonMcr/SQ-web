import {getFontSize} from "@/utils/em.js";

export const leftItem1 = {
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
        const unit = item.seriesName === '总产值' ? '万元' : '%';
        result += `${item.seriesName}: <strong>${item.value}</strong> ${unit}<br/>`;
      });
      return result;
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
      name: "总产值",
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
    {
      // 强制设置刻度范围
      min: function () {
        // return Math.floor(value.min * 0.8); // 最小值
        return 0;
      },
      max: function () {
        // return Math.ceil(value.max * 1.2); // 最大值
        return 10; // 最大值
      },
      type: 'value',
      name: "增速%",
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
      },
      nameTextStyle: {
        color: '#A4C1D0', // 文字颜色
        fontSize: getFontSize(14),  // 文字大小
        fontWeight: 'normal', // 文字粗细
        textAlign: 'right',
        padding: [0, 0, getFontSize(2), getFontSize(20)],
      },
      position: 'right', // 显示在右侧
    }
  ],
  series: [
    {
      name: '总产值',
      data: [],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#2362ED"
      },
      z: 2 // 确保柱状图在曲线图上方
    },
    {
      yAxisIndex: 1,
      z: 1, // 确保曲线图在柱状图下方
      name: '增速',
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
  grid: {
    top: "0%",
    left: "0%",
    right: "0%",
    bottom: "0%"
  },
  tooltip: {
    trigger: 'item',
    formatter: function(params) {
      // params.data: 当前数据项
      // params.percent: ECharts 自动计算的比例
      return `${params.marker} ${params.name}<br/>
              数值: ${params.value}<br/>
              占比: ${params.percent}%`;
    }
  },
  legend: {
    top: 'center',
    right: '2%',
    orient: "vertical",
    icon: 'circle',
    itemGap:6,
    // ↓↓↓↓↓ 修改/添加这几行 ↓↓↓↓↓
    type: 'scroll',  // 启用滚动
    pageIconColor: '#fff',  // 翻页按钮颜色
    pageIconInactiveColor: '#888',  // 翻页按钮禁用颜色
    pageIconSize: 10,  // 翻页按钮大小
    pageButtonItemGap: 2,  // 翻页按钮间距
    // ↑↑↑↑↑ 修改/添加这几行 ↑↑↑↑↑
    // 图例格式化 - 在名称后面添加数值和百分比
    formatter: function (name) {
      // 找到对应的数据项
      const item = leftItem2.series[0].data.find(d => d.name === name);
      if (item) {
        // 返回格式化文本：名称 + 数值 + 百分比，并加粗显示
        return `{name|${name}} {value|${item.value} }`;
      }
      return name;
    },
    textStyle: {
      align: 'right',
      rich: {
        name: {
          fontSize: getFontSize(14),
          fontWeight: 400,
          color: 'rgba(255,255,255,0.8)',
          align: 'left',
          padding: [0, getFontSize(20), 0, 0],
          width: 70,
        },
        value: {
          fontSize: getFontSize(16),
          fontWeight: 'bold',
          color: 'rgba(255,255,255,1)',
          align: 'right',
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
      name: '农牧产值结构分析',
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
        // formatter: function (params) {
        //   // 只显示"其他"标签
        //   if (params.name === '其他') {
        //     // return params.name + '\n' + params.value + ' (' + params.percent + '%)';
        //     return params.name + '\n' + params.percent + '%';
        //   }
        //   return ''; // 其他标签返回空字符串
        // },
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
        // {value: 112, name: '牧草产业', labelLine: {show: false}, label: {show: false}},
        // {value: 112, name: '秧牛产业', labelLine: {show: false}, label: {show: false}},
        // {value: 112, name: '绵羊产业', labelLine: {show: false}, label: {show: false}},
        // {value: 82, name: '其他'}
      ]
    }
  ]
}
export const leftItem3 = {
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
    left: '6%',
    right: '16%',
    bottom: '6%',
    top: '8%',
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
    // data: ['尼呷镇', '色须镇', '洛须镇', '虾扎镇', '温波镇'],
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
      padding: [0, 2, 0, 0],// [上, 右, 下, 左] padding
      fontFamily: "Source Han Sans CN"
    },
    splitLine: {
      show: false // 去掉x轴网格线
    }
  },
  series: [
    {
      name: '数值',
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
        fontSize: getFontSize(14),
        fontWeight: 'bold'
      },
      barWidth: '60%'
    }
  ]
};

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
    formatter: function (params) {
      let result = `${params[0].name}<br/>`;
      params.forEach(item => {
        const unit = item.seriesName === '总产值' ? '万元' : '%';
        result += `${item.seriesName}: <strong>${item.value}</strong> ${unit}<br/>`;
      });
      return result;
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
    // data: ['2021', '2022', '2023', '2024', '2025'],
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
      name: "贡献率",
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
      name: '贡献率',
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
    formatter: function (params) {
      let result = `${params[0].name}<br/>`;
      params.forEach(item => {
        const unit = '万元';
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
      name: "收益",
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
      name: '收益',
      data: [],
      type: 'bar',
      barWidth: "30%",
      itemStyle: {
        color: "#2362ED"
      },
    },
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
      // params.data: 当前数据项
      // params.percent: ECharts 自动计算的比例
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
      color: "#ffffff",
      rich: {
        name: {
          fontSize: getFontSize(14),
          fontWeight: 400,
          color: 'rgba(255,255,255,0.8)',
          align: 'left',
          padding: [0, getFontSize(20), 0, 0],
          width: 80,  // 名称占用宽度
        },
        value: {
          fontSize: getFontSize(16),
          fontWeight: 'bold',
          align: 'right',  // 右对齐
          color: '#ffffff',
          padding: [0, 0, 0, 0],
          width: 50,  // 数值占用宽度
        }
      }
    },
  },
  series: [
    {
      name: '农牧产业主体分析',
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
        // formatter: function (params) {
        //   // 只显示"其他"标签
        //   if (params.name === '其他') {
        //     // return params.name + '\n' + params.value + ' (' + params.percent + '%)';
        //     return params.name + '\n' + params.percent + '%';
        //   }
        //   return ''; // 其他标签返回空字符串
        // },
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
        // {value: 24, name: '牧草种植', labelLine: {show: false}, label: {show: false}},
        // {value: 24, name: '牦牛、绵羊养殖', labelLine: {show: false}, label: {show: false}},
        // {value: 20, name: '奶品、加工屠宰', labelLine: {show: false}, label: {show: false}},
        // {value: 32, name: '农牧业流通'}
      ]
    }
  ]
}
