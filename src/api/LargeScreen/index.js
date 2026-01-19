// 引入公共请求模块
import {instance as request} from '@/api/token-axios.js'
import {processYourPastureData} from "@/utils/formateData.js";
import {sortAndLimitData} from "@/utils/sortAndLimitData.js";
import {formatNumber_flot1} from "@/utils/number.js";
import {dayjs} from "element-plus";

const API_URL = import.meta.env.VITE_API_FILLIN_URL
const API_BASICMANAGE_URL = import.meta.env.VITE_API_BASICMANAGE_URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
// // 需要 token 的请求（默认）
// export const analysisOfAnnualOutputValue = () => {
//   return request({
//     url: API_URL + "/ScreenDisplay",
//     method: "get",
//     params: {
//       screenId: 1,
//       businessTypeId: 2
//     }
//     // 默认会携带 token
//   })
// }

// // 不需要 token 的请求
// export const publicApi = () => {
//   return request({
//     url: API_URL + "/public",
//     method: "get",
//     needToken: false  // 不携带 token
//     withCredentials: true  // 携带 cookie
//   })
// }

// 历年农牧总产值分析
export const analysisOfAnnualOutputValue = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 1,
      businessTypeId: 2
    }
  }).then(response => {
    const data = response.data?.data;
    const xAxisData = [];
    const total_output_value = [];
    const yoy_growth_percent = [];
    if (data && data.length) {
      data?.forEach(item => {
        xAxisData.push(item.statisticalYear);
        total_output_value.push(item.total_output_value);
        yoy_growth_percent.push(item.yoy_growth_percent || 0);
      })
    }
    return {
      xAxisData,
      total_output_value,
      yoy_growth_percent
    }
  })
}

// 农牧产值结构分析
export const getAgricultural = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 1,
      businessTypeId: 3
    }
  }).then(response => {
    const data = response.data?.data;
    const _data = [];
    if (data && data.length) {
      data.forEach((item, index) => {
        _data.push(
          {
            value: item.industry_output_value || 0,
            name: item.industry_type || index,
            labelLine: {show: false},
            label: {show: false}
          }
        )
      })
      // _data[_data.length - 1].labelLine.show = _data[_data.length - 1].label.show = true;
      return _data.sort((a, b) => (b.value - a.value));
    }
  })
}

// 乡镇农牧产值Top5
export const getTownship = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 1,
      businessTypeId: 4
    }
  }).then(response => {
    const data = response.data?.data.sort((a, b) => {
      return b.township_total_output_value - a.township_total_output_value;
    }).slice(0, 5).reverse();
    const yAxisData = [];
    const xAxisData = [];

    if (data && data.length) {
      data?.forEach(item => {
        xAxisData.push(item.township_total_output_value);
        yAxisData.push(item.township_name)
      })
    }
    return {
      xAxisData, yAxisData
    }
  })
}

//农牧产业经济贡献率
export const getAgriculturalIndustry = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 1,
      businessTypeId: 6
    }
  }).then(response => {
    const data = response.data?.data;
    const xAxisData = [];
    const series_0_Data = [];
    if (data && data.length) {
      data?.forEach(item => {
        xAxisData.push(item.statisticalYear);
        series_0_Data.push(item.gdp_ratio)
      })
    }
    return {
      xAxisData,
      series_0_Data
    }
  })
}

// 牧民户均收益分析
export const getHerdsmenIncome = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 1,
      businessTypeId: 7
    }
  }).then(response => {
    const data = response.data?.data;
    const xAxisData = [];
    const series_0_Data = [];
    if (data && data.length) {
      data?.forEach(item => {
        xAxisData.push(item.statisticalYear);
        series_0_Data.push(item.total_income)
      })
    }
    return {
      xAxisData,
      series_0_Data
    }
  })
}

//农牧产业主体分析
export const getAgricultureAndAnimal = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 1,
      businessTypeId: 9
    }
  }).then(response => {
    const data = response.data?.data;
    const _data = []
    if (data && data.length) {
      data?.forEach(item => {
        _data.push(
          {
            value: item.subject_count,
            name: item.subject_type,
            labelLine: {show: false},
            label: {show: false}
          },
        )
      })
      // _data[_data.length - 1].labelLine.show = _data[_data.length - 1].label.show = true;
    }
    return {
      data: _data.sort((a, b) => (b.value - a.value))
    }
  })
}

// 上全县各种总的和分类的产值
export const getOutputValue = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 1,
      businessTypeId: 1
    }
  }).then(response => {
    const data = response.data?.data;
    if (data) {
      return data
    }
    return {}
  })
}

// 主体分布
export const topicDistribution = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 1,
      businessTypeId: 10
    }
  }).then(response => {
    const data = response.data?.data;
    if (data) {
      return data
    }
    return {}
  })
}

//智慧监管
export const getSmartSupervision = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 1,
      businessTypeId: 8
    }
  }).then(response => {
    const data = response.data?.data;
    const list = [];

    if (data && data.length) {
      data.forEach(obj => {
        list.push({
          coverage_rate: obj.coverage_rate, // 覆盖率
          degraded_area: obj.degraded_area, // 降解/退化面积
          grassland_area: obj.grassland_area, // 草地面积
          subject_name: obj.subject_name,  // 名称
          id: obj.recordId,
          video_stream_url: obj.video_stream_url// 视频地址
        })
      })
    }
    return list
  })
}

// 牧草概览
export const getGrassOverview = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 2,
      businessTypeId: 11
    }
  }).then(response => {
    const data = response.data?.data;
    if (data) {
      return data
    }
    return {}
  })
}

// 历年牧草产业概况
export const getOverviewOfGrasslandovertheYears = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 2,
      businessTypeId: 12
    }
  }).then(response => {
    const data = response.data?.data;
    const statisticalYear = [];
    const annual_output_value = [];
    const annual_yield = [];
    const grass_planting_area = [];
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear);
        annual_output_value.push(obj.annual_output_value); // 全县牧草总产值(万元)
        annual_yield.push(obj.annual_yield); // "全县牧草年度产量(万吨)"
        grass_planting_area.push(obj.grass_planting_area); //全县牧草种植面积(万亩)
      })
    }
    return {
      statisticalYear,
      annual_output_value,
      annual_yield,
      grass_planting_area,
    }
  })
}

// 乡镇产业概况
export const getOverviewOfTownshipIndustries = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 2,
      businessTypeId: 13
    }
  }).then(response => {
    const data = response.data?.data;
    const township_name = [];
    const annual_output_value = [];
    const annual_yield = [];
    const grass_planting_area = [];
    if (data && data.length) {
      data.forEach(obj => {
        township_name.push(obj.township_name);
        annual_output_value.push(obj.annual_output_value); // 全县牧草总产值(万元)
        annual_yield.push(obj.annual_yield); // "全县牧草年度产量(万吨)"
        grass_planting_area.push(obj.grass_planting_area); //全县牧草种植面积(万亩)
      })
    }
    return {
      township_name,
      annual_output_value,
      annual_yield,
      grass_planting_area,
    }
  })
}

// getOverviewOfTownshipIndustriesSort
export const getOverviewOfTownshipIndustriesSort = (sortKey) => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 2,
      businessTypeId: 13
    }
  }).then(response => {
    const data = response.data?.data.sort((a, b) => {
      return b[sortKey] - a[sortKey];
    }).slice(0, 10).reverse();
    const township_name = [];
    const value_list = [];
    if (data && data.length) {
      data.forEach(obj => {
        township_name.push(obj.township_name);
        value_list.push(obj[sortKey])
      })
    }
    return {
      township_name,
      value_list,
    }
  })
}
// 年度_重点区域灾害监测
export const getKeyDisasterMonitoring = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 2,
      businessTypeId: 95
    }
  }).then((response) => {
    const data = response.data?.data;
    let weather_warning_count = "";// 气象预警次数
    let pest_warning_count = "";// 病虫害预警次数
    let soil_moisture_warning_count = "";// 土壤墒情预警次数
    const dataList = [];
    if (data && data.length) {
      weather_warning_count = data[0].weather_warning_count;
      pest_warning_count = data[0].pest_warning_count;
      soil_moisture_warning_count = data[0].soil_moisture_warning_count;
      dataList.push(weather_warning_count, pest_warning_count, soil_moisture_warning_count)
    }
    return dataList;
  })
}

// 今日_重点区域灾害监测
export const getKeyDisasterMonitoring_today = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 2,
      businessTypeId: 96
    }
  }).then((response) => {
    const data = response.data?.data;
    let weather_warning_count = "";// 气象预警次数
    let pest_warning_count = "";// 病虫害预警次数
    let soil_moisture_warning_count = "";// 土壤墒情预警次数
    const dataList = [];
    if (data && data.length) {
      weather_warning_count = data[0].weather_warning_count;
      pest_warning_count = data[0].pest_warning_count;
      soil_moisture_warning_count = data[0].soil_moisture_warning_count;
      dataList.push(weather_warning_count, pest_warning_count, soil_moisture_warning_count)
    }
    return dataList;
  })
}

//  牧草品种分析
export const getAnalysisOfGrassVarieties = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 2,
      businessTypeId: 14
    }
  }).then(response => {
    const data = response.data?.data;
    if (data && data.length) {
      return processYourPastureData(data)
    }
    return []
  })
}

// 牧草加工分析
export const getAnalysisOfGrassProcessing = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 2,
      businessTypeId: 15
    }
  }).then(response => {
    const data = response.data?.data;
    let hay_processed_yield = 0; // 干草
    let fresh_processed_yield = 0; // 鲜草
    let silage_processed_yield = 0; // 青储
    let other_processed_yield = 0; // 其他
    const dataList = [];
    if (data && data.length) {
      const _data = data[0];
      hay_processed_yield = _data.hay_processed_yield;
      fresh_processed_yield = _data.fresh_processed_yield;
      silage_processed_yield = _data.silage_processed_yield;
      other_processed_yield = _data.other_processed_yield;
      dataList.push({
          value: hay_processed_yield, name: '干草', labelLine: {show: false}, label: {show: false}
        },
        {
          value: fresh_processed_yield, name: '鲜草', labelLine: {show: false}, label: {show: false}
        },
        {
          value: silage_processed_yield, name: '青储', labelLine: {show: false}, label: {show: false}
        },
        {
          value: other_processed_yield, name: '其他', labelLine: {show: false}, label: {show: false}
        }
      )
    }
    return dataList.sort((a, b) => (b.value - a.value));
  })
}

// 草场生态保护
export const getGrasslandEcologicalProtection = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 2,
      businessTypeId: 16
    }
  }).then(response => {
    const data = response.data?.data;
    let non_degraded_area = 0; // 未退化面积
    let degraded_area = 0; // 退化面积
    let planting_area = 0; // 种植面积
    let sum_area = 0;
    const dataList = [];
    if (data && data.length) {
      const _data = data[0];
      non_degraded_area = _data.non_degraded_area;
      degraded_area = _data.degraded_area;
      planting_area = _data.planting_area;
      sum_area = _data.usable_grassland_area;
      dataList.push({
          value: planting_area, name: '种植面积'
        },
        {
          value: degraded_area, name: '退化面积'
        },
        {
          value: non_degraded_area, name: '未退化面积'
        },
      )
    }
    return [dataList, sum_area];
  })
}

// 基地牧草产量分析
export const getBaseGrassYield = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 2,
      businessTypeId: 17
    }
  }).then(response => {
    const data = response.data?.data;
    const list = [];
    if (data && data.length) {
      data.forEach((obj) => {
        list.push(
          {value: obj.base_yield, name: obj.base_name, labelLine: {show: false}, label: {show: false}},
        )
      })
      // list[list.length - 1].labelLine = {show: true};
      // list[list.length - 1].label = {show: true};
    }
    return list.sort((a, b) => (b.value - a.value));
  })
}

// 右侧基地分布
export const getBaseDistribution = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 2,
      businessTypeId: 19
    }
  }).then(response => {
    const data = response.data?.data;
    if (data) {
      return data
    }
    return {}
  })
}

// 基地分布（耗牛）
export const getBaseDistribution_Yak = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 3,
      businessTypeId: 91
    }
  }).then(response => {
    const data = response.data?.data;
    if (data) {
      return data
    }
    return {}
  })
}

// 基地分布（藏系羊）
export const getBaseDistribution_TibetanSheep = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 4,
      businessTypeId: 62
    }
  }).then(response => {
    const data = response.data?.data;
    if (data) {
      return data
    }
    return {}
  })
}

// 耗牛产业概览
export const getCattleIndustryOverview = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 3,
      businessTypeId: 32
    }
  }).then(response => {
    const data = response.data?.data;
    if (data && data.length) {
      return data[0];
    }
    return {}
  })
}

// 历年产值变化
export const getyakOutputValue = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 3,
      businessTypeId: 33
    }
  }).then(response => {
    const data = response.data?.data;

    const overTheYears = [];
    const dataList = [];
    if (data && data.length) {
      data.forEach(obj => {
        overTheYears.push(obj.statisticalYear);
        dataList.push(obj.yak_total_output_value)
      })
    }
    return {overTheYears, dataList}
  })
}


// 历年均存栏/出栏
export const getYakExistinAndOut = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 3,
      businessTypeId: 34
    }
  }).then(response => {
    const data = response.data?.data;

    const overTheYears = [];
    const yak_avg_stock = [];
    const yak_annual_slaughter = [];
    if (data && data.length) {
      data.forEach(obj => {
        overTheYears.push(obj.statisticalYear);
        yak_annual_slaughter.push(obj.yak_annual_slaughter)
        yak_avg_stock.push(obj.yak_avg_stock)
      })
    }
    return {overTheYears, yak_annual_slaughter, yak_avg_stock}
  })
}

// 历年育种成效
export const getYakBreeding = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 3,
      businessTypeId: 35
    }
  }).then(response => {
    const data = response.data?.data;

    const overTheYears = [];
    const calving_rate_percent = [];
    const improved_breed_coverage_percent = [];
    if (data && data.length) {
      data.forEach(obj => {
        overTheYears.push(obj.statisticalYear);
        improved_breed_coverage_percent.push(obj.improved_breed_coverage_percent)
        calving_rate_percent.push(obj.calving_rate_percent)
      })
    }
    return {overTheYears, improved_breed_coverage_percent, calving_rate_percent}
  })
}

// 养殖头均成本与效益
export const getYakCostToBenefit = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 3,
      businessTypeId: 36
    }
  }).then(response => {
    const data = response.data?.data;

    const overTheYears = [];
    const feed_cost = [];
    const labor_cost = [];
    const vaccine_cost = [];
    const slaughter_benefit = [];
    if (data && data.length) {
      data.forEach(obj => {
        overTheYears.push(obj.statisticalYear);
        feed_cost.push(obj.feed_cost) // 饲料
        labor_cost.push(obj.labor_cost) //  人工
        vaccine_cost.push(obj.vaccine_cost) // 疫苗
        slaughter_benefit.push(obj.slaughter_benefit) // 出栏效益
      })
    }
    return {overTheYears, feed_cost, labor_cost, vaccine_cost, slaughter_benefit}
  })
}

// 牦牛近12个月市场价格走势
export const getYak12MonthMarketTrend = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 3,
      businessTypeId: 89
    }
  }).then(response => {
    const data = response.data?.data;

    const statistical_month = [];
    const beef_price_cny_per_kg = [];
    const milk_price_cny_per_kg = [];
    const yak_live_price_cny_per_kg = [];
    if (data && data.length) {
      data.sort((a, b) => a.statisticalYear - b.statisticalYear || a.statistical_month - b.statistical_month).forEach(obj => {
        statistical_month.push(obj.statistical_month);
        beef_price_cny_per_kg.push(obj.beef_price_cny_per_kg);
        milk_price_cny_per_kg.push(obj.milk_price_cny_per_kg);
        yak_live_price_cny_per_kg.push(obj.yak_live_price_cny_per_kg);
      })
    }
    return {statistical_month, list: [yak_live_price_cny_per_kg, beef_price_cny_per_kg, milk_price_cny_per_kg]}
  })
}

// 乡镇牦牛养殖牧民总数 Top5
export const getTotalNumberOfHerdsmen = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 3,
      businessTypeId: 37
    }
  }).then(response => {
    const data = response.data?.data.sort((a, b) => {
      return a.herdsman_count - b.herdsman_count
    });

    const statisticalYear = [];
    const township_name = [];
    const herdsman_count = [];
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear);
        township_name.push(obj.township_name);
        herdsman_count.push(obj.herdsman_count);
      })
    }
    return {statisticalYear, township_name, herdsman_count}
  })
}


// 历年牦牛产奶量
export const getYakMilkProduction = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 3,
      businessTypeId: 38
    }
  }).then(response => {
    const data = response.data?.data;

    const statisticalYear = [];
    const yak_milk_yield_ton = [];
    const herdsman_count = [];
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear);
        yak_milk_yield_ton.push(obj.yak_milk_yield_ton);
      })
    }
    return {statisticalYear, yak_milk_yield_ton}
  })
}

// 牦牛加工结构
export const getYakProcessingStructure = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 3,
      businessTypeId: 39
    }
  }).then(response => {
    const data = response.data?.data;
    const _data = {}
    let list = [];
    if (data && data.length) {
      _data.yak_jerky_ton = data[0].yak_jerky_ton;
      _data.fresh_yak_meat_ton = data[0].fresh_yak_meat_ton;
      _data.other_products_ton = data[0].other_products_ton;
      list = [
        {value: _data.yak_jerky_ton || 0, name: '牦牛肉干', labelLine: {show: false}, label: {show: false}},
        {value: _data.fresh_yak_meat_ton || 0, name: '鲜牦牛肉', labelLine: {show: false}, label: {show: false}},
        {value: _data.other_products_ton || 0, name: '其他', labelLine: {show: false}, label: {show: false}},
      ]
    }
    return list.sort((a, b) => (b.value - a.value));
  })
}

//  绵羊概览
export const getSheepOverview = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 4,
      businessTypeId: 52
    }
  }).then(response => {
    const data = response.data?.data;
    const _data = {}
    if (data && data.length) {
      _data.sheep_year_stock = data[0].sheep_year_stock; // 绵羊年存栏(万只)
      _data.sheep_year_slaughter = data[0].sheep_year_slaughter; // 绵羊年出栏(万只)
      _data.total_output_value = data[0].total_output_value; // 年度总产值(万元)
      _data.herders_avg_breeding_income = data[0].herders_avg_breeding_income; //牧民人均养殖增收(万元)
      _data.employment_population = data[0].employment_population; //产业带动就业人数(万人)
    }
    return _data
  })
}

// 全县绵羊概况
export const geTentireCountySheepOverview = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 4,
      businessTypeId: 53
    }
  }).then(response => {
    const data = response.data?.data;
    const _data = {}
    if (data && data.length) {
      _data.ewe_stock = data[0].ewe_stock; // 母羊存栏
      _data.lamb_stock = data[0].lamb_stock; // 仔羊存栏(万只)
      _data.meat_sheep_stock = data[0].meat_sheep_stock; // 肉羊存栏(万元)
      _data.farming_enterprise_count = data[0].farming_enterprise_count; //养殖企业
    }
    return _data
  })
}

// 历年存栏/出栏分析
export const getSheepSlaughterAndInventory = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 4,
      businessTypeId: 54
    }
  }).then(response => {
    const data = response.data?.data;
    const statisticalYear = [];
    const annual_avg_stock_count = [];
    const annual_slaughter_count = [];
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear);
        annual_avg_stock_count.push(obj.annual_avg_stock_count);
        annual_slaughter_count.push(obj.annual_slaughter_count);
      })
    }
    return {
      statisticalYear,
      annual_avg_stock_count,
      annual_slaughter_count,
    }
  })
}

//历年绵羊产值变化
export const getAnnualSheepOutputValue = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 4,
      businessTypeId: 55
    }
  }).then(response => {
    const data = response.data?.data;
    const statisticalYear = [];
    const sheep_output_value = [];
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear);
        sheep_output_value.push(obj.sheep_output_value);
      })
    }
    return {
      statisticalYear,
      sheep_output_value
    }
  })
}

// 养殖头均成本与效益
export const getAverageCostAndBenefitOfBreedingHeads = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 4,
      businessTypeId: 56
    }
  }).then(response => {
    const data = response.data?.data;
    const statisticalYear = [];
    const feed_cost = [];
    const vaccine_cost = [];
    const labor_cost = [];
    const benefit_per_head = [];
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear);
        feed_cost.push(obj.feed_cost); // 饲料
        vaccine_cost.push(obj.vaccine_cost); // 疫苗
        labor_cost.push(obj.labor_cost); // 人工
        benefit_per_head.push(obj.benefit_per_head); // 出栏效益(
      })
    }
    return {
      statisticalYear,
      feed_cost,
      vaccine_cost,
      labor_cost,
      benefit_per_head,
    }
  })
}

// 绵羊近12个月市场价格走势
export const getSheepPricesInThePast12Months = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 4,
      businessTypeId: 57
    }
  }).then(response => {
    const data = response.data?.data;
    const statistical_month = [];
    const mutton_price = [];
    const live_sheep_price = [];
    if (data && data.length) {
      data.forEach(obj => {
        statistical_month.push(obj.statistical_month + '月');
        live_sheep_price.push(obj.live_sheep_price || 0);
        mutton_price.push(obj.mutton_price || 0);
      })
    }
    return {
      statistical_month,
      live_sheep_price,
      mutton_price,
    }
  })
}


// 乡镇绵羊养殖牧民总数Top5
export const getTownshipSheepBreedingHerdsmen = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 4,
      businessTypeId: 58
    }
  }).then(response => {
    const data = response.data?.data.sort((a, b) => {
      return b.herder_households - a.herder_households;
    }).slice(0, 5).reverse();
    const township_name = [];
    const herder_households = [];
    if (data && data.length) {
      data.forEach(obj => {
        township_name.push(obj.township_name);
        herder_households.push(obj.herder_households);
      })
    }
    return {
      township_name,
      herder_households,
    }
  })
}

// 乡镇产值 Top5
export const getTownshipOutputValue = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 4,
      businessTypeId: 59
    }
  }).then(response => {
    const data = response.data?.data.sort((a, b) => {
      return b.sheep_output_value - a.sheep_output_value;
    }).slice(0, 5).reverse();
    const township_name = [];
    const sheep_output_value = [];
    if (data && data.length) {
      data.forEach(obj => {
        township_name.push(obj.township_name);
        sheep_output_value.push(obj.sheep_output_value);
      })
    }
    return {
      township_name,
      sheep_output_value,
    }
  })
}

//绵羊加工结构分
export const getSheepProcessingStructureClassification = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 4,
      businessTypeId: 60
    }
  }).then(response => {
    const data = response.data?.data;
    const list = [];
    if (data && data.length) {
      const _data = data[0];
      list.push(
        {value: _data.cashmere_ton, name: '羊绒', labelLine: {show: false}, label: {show: false}},
        {value: _data.fresh_mutton_ton, name: '鲜羊肉', labelLine: {show: false}, label: {show: false}},
        {value: _data.other_ton, name: '其他', labelLine: {show: false}, label: {show: false}},
      )
    }
    return list;
  })
}

export const getSheepProcessingStructureClassification_info = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 4,
      businessTypeId: 61
    }
  }).then(response => {
    const data = response.data?.data;
    return data;
  })
}
// 特色农产品概览
export const getOverviewOfFeaturedGriculturalProducts = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 6,
      businessTypeId: 63
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    let artificial_planting_area_mu = ''; // 人工种植面积
    let artificial_planting_yield_ton = ""; // 人工种植年产量
    let total_output_value = ""; // 总产值
    let product_category_count = ""; // 农特产品种类数量
    if (data && data.length) {
      const _data = data[0];
      artificial_planting_area_mu = _data.artificial_planting_area_mu;
      artificial_planting_yield_ton = _data.artificial_planting_yield_ton;
      total_output_value = _data.total_output_value;
      product_category_count = _data.product_category_count;
    }
    return {
      artificial_planting_area_mu,
      artificial_planting_yield_ton,
      total_output_value,
      product_category_count
    }
  })
}

// 历年产值分析
export const getAnalysisOfAnnualOutputValue = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 6,
      businessTypeId: 65
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    const statisticalYear = [];
    const total_specialty_output_value = [];
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear);
        total_specialty_output_value.push(obj.total_specialty_output_value);
      })
    }
    return {
      statisticalYear,
      total_specialty_output_value
    }
  })
}

// 品类产值分析
export const getCategoryOutputValueAnalysis = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 6,
      businessTypeId: 67
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    const baijun_output_value = 0;
    const renshenguo_output_value = 0;
    const dengke_gouqi_output_value = 0;
    const list = [];
    if (data && data.length) {
      const _data = data[0];
      list.push({
          value: _data.baijun_output_value, name: "白菌产值", labelLine: {show: false}, label: {show: false},
        },
        {
          value: _data.renshenguo_output_value, name: '人参果产值', labelLine: {show: false}, label: {show: false},
        },
        {
          value: _data.dengke_gouqi_output_value, name: '邓柯枸杞产值', labelLine: {show: false}, label: {show: false}
        }
      )
    }
    return list;
  })
}

// 种采参与人数分析
export const getPlantingAndHarvesting = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 6,
      businessTypeId: 64
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    const statisticalYear = [];
    const participants_count = [];
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear)
        participants_count.push(obj.participants_count)
      })
    }
    return {
      statisticalYear,
      participants_count,
    };
  })
}

// 乡镇牧民种采户均收入
export const getAverageIncomePerHousehold = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 6,
      businessTypeId: 66
    }
  }).then(reponse => {
    const data = reponse?.data?.data.sort((a, b) => (b.avg_income - a.avg_income)).slice(0, 8);
    const statisticalYear = [];
    const township_name = [];
    const avg_income = [];
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear)
        township_name.push(obj.township_name)
        avg_income.push(obj.avg_income)
      })
    }
    return {
      statisticalYear,
      township_name,
      avg_income,
    };
  })
}

// 销售渠道分析
export const getSalesChannelAnalysis = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 6,
      businessTypeId: 69
    }
  }).then(reponse => {
    const data = reponse?.data?.data.reverse();
    const list = [];
    if (data && data.length) {
      const _data = data.slice(0, 2);
      _data.forEach(obj => {
        const theData = {
          name: obj.statisticalYear,
          value: [],
        }
        theData.value.push(
          obj.ecommerce_sales_value,
          obj.live_stream_sales_value,
          obj.market_sales_value,
          obj.expo_sales_value,
          obj.procurement_sales_value,
          obj.fair_sales_value,
        )
        list.push(theData)
      })
    }
    return list
  })
}

// 乡镇产值分析
export const getAnalysisOfTownshipOutputValue = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 6,
      businessTypeId: 68
    }
  }).then(reponse => {
    const data = reponse?.data?.data.sort((a, b) => (b.output_value - a.output_value));
    const list = [];
    const township_name = [];
    const output_value = [];
    if (data && data.length) {
      data.forEach(obj => {
        township_name.push(obj.township_name)
        output_value.push(obj.output_value)
      })
    }
    return {
      township_name,
      output_value,
    }
  })
}

//白菌相关数据
export const getWhiteFungusRelatedData = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 6,
      businessTypeId: 70
    }
  }).then(reponse => {
    const data = reponse?.data?.data.sort((a, b) => {
      return a.statisticalYear - b.statisticalYear;
    });
    const obj = {};
    if (data && data.length) {
      const _data = data[data.length - 1];
      const _data_2 = data[data.length - 2];
      obj.product_name = _data.product_name; // 特色农产品名称
      obj.picture_path = _data.picture_path[0]; // 图片
      obj.description = _data.description; // 介绍
      obj.annual_yield_ton = _data.annual_yield_ton; // 年产量
      obj.annual_output_value = _data.annual_output_value; // 年产值
      obj.product_emblem = _data.product_emblem;
      //   计算最今年和去年的的年产量同比
      obj.year_on_year_output = formatNumber_flot1((_data.annual_yield_ton - _data_2.annual_yield_ton) / _data_2.annual_yield_ton * 100);
      //   计算最今年和去年的的年产值同比
      obj.year_on_year_outputValue = formatNumber_flot1((_data.annual_output_value - _data_2.annual_output_value) / _data_2.annual_output_value * 100);
    }
    return obj;
  })
}

//人参相关数据
export const getGinsengFruitData = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 6,
      businessTypeId: 71
    }
  }).then(reponse => {
    const data = reponse?.data?.data.sort((a, b) => {
      return a.statisticalYear - b.statisticalYear;
    });
    const obj = {};
    if (data && data.length) {
      const _data = data[data.length - 1];
      const _data_2 = data[data.length - 2];
      obj.product_name = _data.product_name; // 特色农产品名称
      obj.picture_path = _data.picture_path; // 图片
      obj.description = _data.description; // 介绍
      obj.annual_yield_ton = _data.annual_yield_ton; // 年产量
      obj.annual_output_value = _data.annual_output_value; // 年产值
      obj.product_emblem = _data.product_emblem; // 图标名称

      //   计算最今年和去年的的年产量同比
      obj.year_on_year_output = formatNumber_flot1((_data.annual_yield_ton - _data_2.annual_yield_ton) / _data_2.annual_yield_ton * 100);
      //   计算最今年和去年的的年产值同比
      obj.year_on_year_outputValue = formatNumber_flot1((_data.annual_output_value - _data_2.annual_output_value) / _data_2.annual_output_value * 100);

    }
    return obj;
  })
}


//枸杞相关数据
export const getWolfberryData = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 6,
      businessTypeId: 72
    }
  }).then(reponse => {
    const data = reponse?.data?.data.sort((a, b) => {
      return a.statisticalYear - b.statisticalYear;
    });
    const obj = {};
    if (data && data.length) {
      const _data = data[data.length - 1];
      const _data_2 = data[data.length - 2];
      obj.product_name = _data.product_name; // 特色农产品名称
      obj.picture_path = _data.picture_path; // 图片
      obj.description = _data.description; // 介绍
      obj.annual_yield_ton = _data.annual_yield_ton; // 年产量
      obj.annual_output_value = _data.annual_output_value; // 年产值
      obj.product_emblem = _data.product_emblem; // 图标名称

      //   计算最今年和去年的的年产量同比
      obj.year_on_year_output = formatNumber_flot1((_data.annual_yield_ton - _data_2.annual_yield_ton) / _data_2.annual_yield_ton * 100);
      //   计算最今年和去年的的年产值同比
      obj.year_on_year_outputValue = formatNumber_flot1((_data.annual_output_value - _data_2.annual_output_value) / _data_2.annual_output_value * 100);

    }
    return obj;
  })
}

// 中藏药概览
export const getOverviewOfChineseAndTibetanMedicine = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 5,
      businessTypeId: 73
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    let planted_area_mu = ''; // 人工种植面积
    let annual_yield_ton = ""; // 人工种植年产量
    let total_output_value = ""; // 总产值
    let herb_variety_count = ""; // 中藏药种类
    if (data && data.length) {
      const _data = data[0];
      planted_area_mu = _data.planted_area_mu;
      annual_yield_ton = _data.annual_yield_ton;
      total_output_value = _data.total_output_value;
      herb_variety_count = _data.herb_variety_count;
    }
    return {
      planted_area_mu,
      annual_yield_ton,
      total_output_value,
      herb_variety_count
    }
  })
}

// 中藏药历年产值分析
export const getOutputValueOfChineseAndTibetanMedicine = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 5,
      businessTypeId: 75
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    const tcm_total_output_value = [];
    const statisticalYear = [];
    if (data && data.length) {
      data.forEach(obj => {
        tcm_total_output_value.push(obj.tcm_total_output_value)
        statisticalYear.push(obj.statisticalYear)
      })
    }
    return {
      tcm_total_output_value,
      statisticalYear,
    }
  })
}

// 中藏药品类产值分析
export const getOutputValueOfChineseAndTibetanPharmaceuticals = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 5,
      businessTypeId: 77
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    const list = [];
    if (data && data.length) {
      data.forEach(obj => {
        list.push({value: obj.output_value, name: obj.herb_name, labelLine: {show: false}, label: {show: false}},)
      })
      // list[list.length - 1].labelLine.show = true;
      // list[list.length - 1].label.show = true;
    }
    return list.sort((a, b) => (b.value - a.value));
  })
}

// 牧民种采趋势分析
export const getHerdsmenPlantingAndHarvesting = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 5,
      businessTypeId: 74
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    const statisticalYear = [];
    const participation_count = [];
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear);
        participation_count.push(obj.participation_count);
      })
    }
    return {
      statisticalYear, participation_count
    };
  })
}

// 乡镇牧民种采户均收入
export const getPerCapitaIncomeOfChineseAndTibetanMedicineHerdsmen = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 5,
      businessTypeId: 76
    }
  }).then(reponse => {
    const data = reponse?.data?.data.sort((a, b) => (b.household_income - a.household_income)).slice(0, 5);
    const township_name = [];
    const household_income = [];
    if (data && data.length) {
      data.forEach(obj => {
        township_name.push(obj.township_name);
        household_income.push(obj.household_income);
      })
    }
    return {
      township_name, household_income
    };
  })
}

// 多渠道销售分析
export const getMultiChannelSalesAnalysis = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 5,
      businessTypeId: 79
    }
  }).then(reponse => {
    const data = reponse?.data?.data.reverse();
    const list = [];
    if (data && data.length) {
      const _data = data.slice(0, 2);
      _data.forEach(obj => {
        const theData = {
          name: obj.statisticalYear,
          value: [],
        }
        theData.value.push(
          obj.ecom_sales_value,
          obj.live_sales_value,
          obj.market_sales_value,
          obj.expo_sales_value,
          obj.purchase_sales_value,
          obj.fair_sales_value,
        )
        list.push(theData)
      })
    }
    return list
  })
}

// 乡镇产值分析
export const getAnalysisOfTownshipOutputValue_ChineseTibetanMedicine = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 5,
      businessTypeId: 78
    }
  }).then(reponse => {
    const data = reponse?.data?.data.sort((a, b) => (b.output_value - a.output_value));
    const township_name = [];
    const output_value = [];
    if (data && data.length) {
      data.forEach(obj => {
        township_name.push(obj.township_name)
        output_value.push(obj.output_value)
      })
    }
    return {
      township_name,
      output_value,
    }
  })
}

//  石渠冬虫夏草相关数据
export const getShiquCordycepsSinensisRelatedData = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 5,
      businessTypeId: 80
    }
  }).then(reponse => {
    const data = reponse?.data?.data.sort((a, b) => {
      return a.statisticalYear - b.statisticalYear;
    });
    const obj = {};
    if (data && data.length) {
      const _data = data[data.length - 1];
      const _data_2 = data[data.length - 2];
      obj.product_name = _data.product_name; // 特色农产品名称
      obj.picture_url = _data.picture_url; // 图片
      obj.description = _data.description; // 介绍
      obj.annual_yield_ton = _data.annual_yield_ton; // 年产量
      obj.annual_output_value = _data.annual_output_value; // 年产值

      obj.year_on_year_output = 0;
      obj.year_on_year_outputValue = 0;
      if (_data_2) {
        //   计算最今年和去年的的年产量同比
        obj.year_on_year_output = formatNumber_flot1((_data.annual_yield_ton - _data_2.annual_yield_ton) / _data_2.annual_yield_ton * 100);
        //   计算最今年和去年的的年产值同比
        obj.year_on_year_outputValue = formatNumber_flot1((_data.annual_output_value - _data_2.annual_output_value) / _data_2.annual_output_value * 100);
      }
    }
    return obj;
  })
}

// 石渠贝母相关数据
export const getDataRelatedToShiquFritillaria = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 5,
      businessTypeId: 81
    }
  }).then(reponse => {
    const data = reponse?.data?.data.sort((a, b) => {
      return a.statisticalYear - b.statisticalYear;
    });
    const obj = {};
    if (data && data.length) {
      const _data = data[data.length - 1];
      const _data_2 = data[data.length - 2];
      obj.product_name = _data.product_name; // 特色农产品名称
      obj.picture_url = _data.picture_url; // 图片
      obj.description = _data.description; // 介绍
      obj.annual_yield_ton = _data.annual_yield_ton; // 年产量
      obj.annual_output_value = _data.annual_output_value; // 年产值

      obj.year_on_year_output = 0;
      obj.year_on_year_outputValue = 0;
      if (_data_2) {
        //   计算最今年和去年的的年产量同比
        obj.year_on_year_output = formatNumber_flot1((_data.annual_yield_ton - _data_2.annual_yield_ton) / _data_2.annual_yield_ton * 100);
        //   计算最今年和去年的的年产值同比
        obj.year_on_year_outputValue = formatNumber_flot1((_data.annual_output_value - _data_2.annual_output_value) / _data_2.annual_output_value * 100);
      }
    }
    return obj;
  })
}

// 石渠县大黄相关数据
export const getDataRelatedToRhubarbInShiquCounty = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 5,
      businessTypeId: 82
    }
  }).then(reponse => {
    const data = reponse?.data?.data.sort((a, b) => {
      return a.statisticalYear - b.statisticalYear;
    });
    const obj = {};
    if (data && data.length) {
      const _data = data[data.length - 1];
      const _data_2 = data[data.length - 2];
      obj.product_name = _data.product_name; // 特色农产品名称
      obj.picture_url = _data.picture_url; // 图片
      obj.description = _data.description; // 介绍
      obj.annual_yield_ton = _data.annual_yield_ton; // 年产量
      obj.annual_output_value = _data.annual_output_value; // 年产值

      //   计算最今年和去年的的年产量同比
      obj.year_on_year_output = formatNumber_flot1((_data.annual_yield_ton - _data_2.annual_yield_ton) / _data_2.annual_yield_ton * 100);
      //   计算最今年和去年的的年产值同比
      obj.year_on_year_outputValue = formatNumber_flot1((_data.annual_output_value - _data_2.annual_output_value) / _data_2.annual_output_value * 100);
    }
    return obj;
  })
}

// 品种种植面积与产量库存
export const getVarietyPlantingAreaAndYieldInventory = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 7,
      businessTypeId: 20
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    const variety_name = []; // 牧草品种名称
    const planting_area = []; // 种植面积(万亩)
    const variety_yield_ton = []; // 品种产量(吨)
    const variety_planting_trend_obj = { // 品种种植趋势
      series: [],
      yearRange: []
    }
    const varietyInventory_obj = {}
    const stock_amount = []; //  库存存量(万吨)
    if (data && data.length) {
      data.forEach(obj => {
        if (obj.moduleName === '品种种植面积') { //品种种植面积
          const list = obj.data;
          list.forEach(item => {
            planting_area.push({
              value: item.plantingArea, name: item.varietyName, labelLine: {show: false}, label: {show: false}
            })
          })
          // planting_area[planting_area.length - 1].labelLine.show = true;
          // planting_area[planting_area.length - 1].label.show = true;

        } else if (obj.moduleName === '品种种植趋势') { // 品种种植趋势
          const list = obj.data.series;
          list.forEach(item => {
            const serieObj = {
              data: []
            };
            serieObj.varietyName = item.varietyName;
            item.points.forEach(o => {
              serieObj.data.push(o.plantingArea || 0)
            })
            variety_planting_trend_obj.series.push(serieObj);
          })
          variety_planting_trend_obj.yearRange = obj.data.yearRange;
        } else if (obj.moduleName === '品种产量') { // 品种产量
          const list = obj.data;
          list.forEach(obj => {
            variety_yield_ton.push({
              value: obj.varietyYieldTon, name: obj.varietyName
            })
          })
        } else if (obj.moduleName === '品种库存') { // 品种库存
          varietyInventory_obj.data = [];
          varietyInventory_obj.xAxisData = [];
          const list = obj.data.sort((a, b) => (b.stockAmount - a.stockAmount));
          list.forEach(item => {
            varietyInventory_obj.data.push(item.stockAmount);
            varietyInventory_obj.xAxisData.push(item.varietyName);
          })
        }
      })
    }
    return {
      variety_name,
      variety_planting_trend_obj,
      varietyInventory_obj,
      planting_area,
      variety_yield_ton,
      stock_amount,
    };
  })
}

//燕麦交易趋势
export const getOatTradingTrends = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 7,
      businessTypeId: 22
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    const statisticalYear = [];
    const price_value = [];
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear)
        price_value.push(obj.price_value)
      })
    }
    return {
      statisticalYear,
      price_value,
    };
  })
}

// 披碱草交易趋势
export const getTrendOfAlkaliGrassTrading = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 7,
      businessTypeId: 23
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    const statisticalYear = [];
    const price_value = [];
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear)
        price_value.push(obj.price_value)
      })
    }
    return {
      statisticalYear,
      price_value,
    };
  })
}

// 重要品种种植分布
export const getVarietyPlantingAreaDistribution = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 7,
      businessTypeId: 21
    }
  }).then((reponse) => {
    const data = reponse?.data?.data.sort((a, b) => (a.statisticalYear - b.statisticalYear));
    const variety_name_collect = {};
    const seriesObj = {}
    if (data && data.length) {
      let i = 0
      for (i; i < data.length; i++) {
        const obj = data[i];
        variety_name_collect[obj.variety_name] = true;
        if (seriesObj[obj.variety_name]) {
          const bool = seriesObj[obj.variety_name].data.some(o => (o.name === obj.planting_township));
          if (!bool) {
            seriesObj[obj.variety_name].data.push({value: obj.planting_area, name: obj.planting_township})
          }
        } else {
          seriesObj[obj.variety_name] = {
            variety_name: obj.variety_name,
            data: [{value: obj.planting_area, name: obj.planting_township}],
            variety_image: obj.variety_image[0]
          }
        }
      }
    }

    return {
      seriesObj,
      variety_name_list: Object.keys(variety_name_collect)
    }
  })
}

// 历年牧草总产量
export const getTotalAnnualGrassProduction = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 8,
      businessTypeId: 24
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    const statisticalYear = [];
    const total_pasture_yield_ton = [];
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear)
        total_pasture_yield_ton.push(obj.total_pasture_yield_ton)
      })
    }
    return {
      statisticalYear,
      total_pasture_yield_ton,
    };
  })
}

// 乡镇牧草产值、产量
export const getOutputValueAndYieldOfGrassInTownsAndVillages = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 8,
      businessTypeId: 25
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    const township_name = [];
    const pasture_variety_output_value = []; // 产值
    const pasture_variety_output_yield = []; // 产量
    if (data && data.length) {
      data.forEach(obj => {
        township_name.push(obj.township_name)
        pasture_variety_output_value.push(obj.pasture_variety_output_value)
        pasture_variety_output_yield.push(obj.pasture_variety_output_yield)
      })
    }
    return {
      township_name,
      pasture_variety_output_value,
      pasture_variety_output_yield,
    };
  })
}

// 月度鲜草均价
export const getMonthlyFreshGrass = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 8,
      businessTypeId: 31
    }
  }).then(reponse => {
    const data = reponse?.data?.data;
    const statistical_month = [];
    const fresh_grass_price_yuan_per_ton = [];

    if (data && data.length) {
      data.sort((a, b) => a.statisticalYear - b.statisticalYear || a.statistical_month - b.statistical_month).forEach(obj => {
        statistical_month.push(obj.statistical_month + '月')
        fresh_grass_price_yuan_per_ton.push(obj.fresh_grass_price_yuan_per_ton)
      })
    }
    return {
      statistical_month,
      fresh_grass_price_yuan_per_ton
    };
  })
}

// 年度鲜草均价
export const getYearFreshGrass = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 8,
      businessTypeId: 26
    }
  }).then(reponse => {
    const data = reponse?.data?.data;

    const statisticalYear = [];
    const fresh_grass_price_yuan_per_ton = [];

    if (data && data.length) {
      data.sort((a, b) => a.statisticalYear - b.statisticalYear).forEach(obj => {
        statisticalYear.push(obj.statisticalYear + '年')
        fresh_grass_price_yuan_per_ton.push(obj.fresh_grass_price_yuan_per_ton)
      })
    }
    return {
      statisticalYear,
      fresh_grass_price_yuan_per_ton
    };
  })
}

// 月度加工草销售均价
export const getMonthHayGrass = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 8,
      businessTypeId: 31
    }
  }).then(reponse => {
    const data = reponse?.data?.data;

    const statistical_month = [];
    const hay_grass_price_yuan_per_ton = [];

    if (data && data.length) {
      data.sort((a, b) => a.statisticalYear - b.statisticalYear || a.statistical_month - b.statistical_month).forEach(obj => {
        statistical_month.push(obj.statistical_month + '月')
        hay_grass_price_yuan_per_ton.push(obj.hay_grass_price_yuan_per_ton)
      })
    }
    return {
      statistical_month,
      hay_grass_price_yuan_per_ton
    };
  })
}
// 年度加工草销售均价
export const getYearHayGrass = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 8,
      businessTypeId: 26
    }
  }).then(reponse => {
    const data = reponse?.data?.data;

    const statisticalYear = [];
    const dry_grass_price_yuan_per_ton = [];

    if (data && data.length) {
      data.sort((a, b) => a.statisticalYear - b.statisticalYear).forEach(obj => {
        statisticalYear.push(obj.statisticalYear + '年')
        dry_grass_price_yuan_per_ton.push(obj.dry_grass_price_yuan_per_ton)
      })
    }
    return {
      statisticalYear,
      dry_grass_price_yuan_per_ton
    };
  })
}

// 历年不同类型牧草产量、产值
export const getDifferentTypesOfForageOverTheYears = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 8,
      businessTypeId: 27
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    const statisticalYear = []; // 统计年度
    const processed_grass_yield_wan_ton = []; // 加工草产量(万吨)
    const fresh_grass_yield_wan_ton = []; //  鲜草产量(万吨)"
    const processed_grass_output_value_wan_yuan = []; // 加工草产值(万元)
    const fresh_grass_output_value_wan_yuan = []; // 鲜草产值(万元)
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear)
        processed_grass_yield_wan_ton.push(obj.processed_grass_yield_wan_ton)
        fresh_grass_yield_wan_ton.push(obj.fresh_grass_yield_wan_ton)
        processed_grass_output_value_wan_yuan.push(obj.processed_grass_output_value_wan_yuan)
        fresh_grass_output_value_wan_yuan.push(obj.fresh_grass_output_value_wan_yuan)

      })
    }
    return {
      statisticalYear,
      processed_grass_yield_wan_ton,
      fresh_grass_yield_wan_ton,
      processed_grass_output_value_wan_yuan,
      fresh_grass_output_value_wan_yuan,
    }
  })
}

// 主体加工量Top5
export const getTop5MainProcessingQuantities = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 8,
      businessTypeId: 29
    }
  }).then((reponse) => {

    const data = sortAndLimitData(reponse?.data?.data).sort((a, b) => a.processed_yield - b.processed_yield);

    const statisticalYear = []; // 统计年度
    const enterprise_name = []; // 牧草加工企业
    const processed_yield = []; // 加工量（万吨）
    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear)
        enterprise_name.push(obj.enterprise_name)
        processed_yield.push(obj.processed_yield)

      })
    }
    return {
      statisticalYear,
      enterprise_name,
      processed_yield,
    }
  })
}

// 全县牧草销售额结构
export const getStructureOfGrassSalesInTheEntireCounty = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 8,
      businessTypeId: 30
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;


    let silage_sales_value = 0; // 青储销售额(万元)
    let fresh_sales_value = 0; // 鲜草销售额(万元)
    let hay_sales_value = 0; // 干草销售额(万元)
    let pellet_sales_value = 0; // 颗粒销售额(万元)
    let other_sales_value = 0; // 其他销售额(万元)"
    const list = [];
    if (data && data.length) {
      const _data = data[0];
      silage_sales_value = _data.silage_sales_value;
      fresh_sales_value = _data.fresh_sales_value;
      hay_sales_value = _data.hay_sales_value;
      pellet_sales_value = _data.pellet_sales_value;
      other_sales_value = _data.other_sales_value;

      list.push(
        {value: silage_sales_value, name: '青储', labelLine: {show: false}, label: {show: false}},
        {value: fresh_sales_value, name: '鲜草', labelLine: {show: false}, label: {show: false}},
        {value: hay_sales_value, name: '干草', labelLine: {show: false}, label: {show: false}},
        {value: pellet_sales_value, name: '颗粒', labelLine: {show: false}, label: {show: false}},
        {value: other_sales_value, name: '其他', labelLine: {show: false}, label: {show: false}},
      )

    }
    return {
      silage_sales_value,
      fresh_sales_value,
      hay_sales_value,
      pellet_sales_value,
      other_sales_value,
      list
    }
  })
}

// 德荣马草牧业现代农业园-园区概况
export const getDERONGMAParkOverview = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 10,
      businessTypeId: 83
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    let pasture_area_mu = 0; // 草场面积
    let pasture_yield_ton = 0; // 牧草产量
    let pasture_stock_ton = 0; // "牧草存量"
    let parcel_count = 0; // 地块数量
    let variety_count = 0; // 种植品种
    let planting_plan_count = 0; // 种植计划
    if (data && data.length) {
      const _data = data[0];
      pasture_area_mu = _data.pasture_area_mu;
      pasture_yield_ton = _data.pasture_yield_ton;
      pasture_stock_ton = _data.pasture_stock_ton;
      parcel_count = _data.parcel_count;
      variety_count = _data.variety_count;
      planting_plan_count = _data.planting_plan_count;

    }
    return {
      pasture_area_mu,
      pasture_yield_ton,
      pasture_stock_ton,
      parcel_count,
      variety_count,
      planting_plan_count,
    }
  })
}

// 德荣马草牧业现代农业园-虫害分析
export const getDERONGMAPestAnalysis = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 10,
      businessTypeId: 84
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    const list = [];

    if (data && data.length) {
      data.forEach(obj => {
        list.push(
          {
            value: obj.affected_area,
            name: obj.pest_name,
            labelLine: {show: false}, label: {show: false}
          }
        )
      })
      list[list.length - 1].labelLine = {show: false}
      list[list.length - 1].label = {show: false}
    }
    return list
  })
}

// 德荣马草牧业现代农业园-今日预警
export const getDERONGMATodayWwarning = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 10,
      businessTypeId: 87
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    const list = [];

    if (data && data.length) {
      data.forEach(obj => {
        list.push(
          {
            time: String(obj.warning_time).replace('T', ' '),
            message: obj.warning_content,
          }
        )
      })
    }
    return list
  })
}

// 德荣马草牧业现代农业园-农事分析
export const getAgriculturalAnalysis = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 10,
      businessTypeId: 85
    }
  }).then((response) => {
    // const data = response?.data?.data;
    //
    // let statisticalYearList = [];
    // const seriesObj = {};
    //
    // if (data && data.length) {
    //   // 筛选出唯一的businessName
    //   data.forEach(obj => {
    //     const statisticalYear = String(obj.statisticalYear);
    //     if (!statisticalYearList.includes(statisticalYear)) {
    //       statisticalYearList.push(String(statisticalYear))
    //     }
    //   })
    //
    //   statisticalYearList.forEach(year => {
    //     seriesObj[year] = [];
    //   })
    //
    //   data.forEach(obj => {
    //     seriesObj[String(obj.statisticalYear)].push([obj.occur_month - 1, obj.occur_count, obj.farm_task_name])
    //   })
    // }
    //
    // return {
    //   statisticalYearList,
    //   seriesObj
    // }

    const data = response?.data?.data;

    if (!data?.length) {
      return {
        statisticalYearList: [],
        seriesObj: {}
      };
    }

    const seriesObj = Object.create(null);
    const yearSet = new Set();
    const len = data.length;

    for (let i = 0; i < len; i++) {
      const obj = data[i];
      const year = obj.statisticalYear.toString(); // 直接 toString 可能更快

      yearSet.add(year);

      const yearData = seriesObj[year];
      if (yearData) {
        yearData.push([obj.occur_month - 1, obj.occur_count, obj.farm_task_name]);
      } else {
        seriesObj[year] = [[obj.occur_month - 1, obj.occur_count, obj.farm_task_name]];
      }
    }

    return {
      statisticalYearList: Array.from(yearSet),
      seriesObj
    };
  })
}


// 德荣马草牧业现代农业园-气象实时监测-土壤
export const getDERONGMASoilMonitoring = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 10,
      businessTypeId: 88
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    const list = [];
    let obj = {};
    if (data && data.length) {
      const _data = data[0];
      obj.soil_temperature = _data.soil_temperature; // 土壤温度
      obj.soil_humidity = _data.soil_humidity; // 土壤湿度
      obj.soil_conductivity = _data.soil_conductivity; // 土壤电导率
      obj.soil_salinity = _data.soil_salinity; // 土壤盐分"
      obj.soil_water_potential = _data.soil_water_potential; // 土壤水势"
      obj.nitrogen = _data.nitrogen; // 氮
      obj.phosphorus = _data.phosphorus; // 磷
      obj.potassium = _data.potassium; // 钾
      obj.ammonium_nitrogen = _data.ammonium_nitrogen; // 铵态氮
      obj.nitrate_nitrogen = _data.nitrate_nitrogen; // 硝态氮"
    }
    return obj
  })
}

// 德荣马草牧业现代农业园-气象实时监测-空气
export const getDERONGMAAirMonitoring = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 10,
      businessTypeId: 102
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    const list = [];
    let obj = {};
    if (data && data.length) {
      const _data = data[0];
      obj.illuminance = _data.illuminance; // 光照度
      obj.air_humidity = _data.air_humidity; // 空气湿度
      obj.air_temperature = _data.air_temperature; // 空气温度
      obj.atmospheric_pressure = _data.atmospheric_pressure; // 大气压力
      obj.solar_irradiance = _data.solar_irradiance; // 太阳总辐射
      obj.total_precipitation = _data.total_precipitation; // 总雨量
      obj.wind_speed = _data.wind_speed; // 风速
      obj.wind_direction = _data.wind_direction; // 风向
    }
    return obj
  })
}

// 德荣马草牧业现代农业园-智慧物联视频
export const getgetDERONGMASmartIoTVideo = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 10,
      businessTypeId: 107
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;
    if (data && data.length) {
      return data[0].camera_list;
    }
    return []
  })
}


// 牦牛养殖与销售-牦牛年出栏结构分析
export const getAnalysisOfSlaughterStructure = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 12,
      businessTypeId: 43
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    const list = [];
    if (data && data.length) {
      const _data = data[0];

      list.push(
        {value: _data.other_slaughter, name: '其他出栏'},
        {value: _data.fattening_slaughter, name: '育肥出栏'},
        {value: _data.breeding_sale_slaughter, name: '外销种牛出栏'},
        {value: _data.elimination_slaughter, name: '淘汰出栏'},
      )
    }
    return list;
  })
}

// 牦牛养殖与销售-牦牛近一年入栏结构分析
export const getAnalysisOfColumnStructure = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 12,
      businessTypeId: 42
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    const list = [];
    if (data && data.length) {
      const _data = data[0];

      list.push(
        {value: _data.other_inflow, name: '其他出栏'},
        {value: _data.return_inflow, name: '回迁入栏'},
        {value: _data.natural_breeding_inflow, name: '自然繁育入栏'},
        {value: _data.external_purchase_inflow, name: '外购补充入栏'},
      )
    }
    return list;
  })
}

// 牦牛养殖与销售-乡镇牦牛养殖户户均存栏Top5
export const getTop5YaksInStock = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 12,
      businessTypeId: 45
    }
  }).then((reponse) => {
    const data = reponse?.data?.data.sort((a, b) => (b.avg_stock_per_household - a.avg_stock_per_household)).slice(0, 5).reverse();

    const township_name = [];
    const avg_stock_per_household = [];
    if (data && data.length) {
      data.forEach(obj => {
        township_name.push(
          obj.township_name
        )
        avg_stock_per_household.push(
          obj.avg_stock_per_household
        )
      })
    }
    return {
      township_name,
      avg_stock_per_household
    };
  })
}

// 牦牛养殖与销售-养殖企业年均存栏/出栏分析
export const getYakInventoryAndSlaughter = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 12,
      businessTypeId: 47
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    const enterprise_name = [];
    const avg_stock = [];
    const annual_slaughter = [];
    if (data && data.length) {
      data.forEach(obj => {
        enterprise_name.push(
          obj.enterprise_name
        )
        avg_stock.push(
          obj.avg_stock
        )
        annual_slaughter.push(
          obj.annual_slaughter
        )
      })
    }
    return {
      enterprise_name,
      avg_stock,
      annual_slaughter
    };
  })
}

// 牦牛养殖与销售-牦牛近一年年均存栏分析
export const getAnnualAverageInventoryOfYaks = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 12,
      businessTypeId: 41
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    const list = [];

    if (data && data.length) {
      const _data = data[0]

      list.push(
        {value: _data.calf_avg_stock, name: '牛犊', labelLine: {show: false}, label: {show: false}},
        {value: _data.cow_avg_stock, name: '母牛', labelLine: {show: false}, label: {show: false}},
        {value: _data.fatten_avg_stock, name: '育肥', labelLine: {show: false}, label: {show: false}},
      )
    }

    return list;
  })
}

// 牦牛养殖与销售-乡镇牦牛养殖户数量分析
export const getAnalysisOfTheNumberOfYakBreeders = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 12,
      businessTypeId: 44
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    const township_name = [];
    const breeders_households = [];

    if (data && data.length) {
      data.forEach(obj => {
        township_name.push(obj.township_name)
        breeders_households.push(obj.breeders_households)

      })
    }

    return {
      township_name,
      breeders_households
    };
  })
}

// 牦牛养殖与销售-养殖企业年均收益分析
export const getAnnualAverageIncomeAnalysis = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 12,
      businessTypeId: 48
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    const enterprise_name = [];
    const enterprise_avg_income = [];

    if (data && data.length) {
      data.forEach(obj => {
        enterprise_name.push(obj.enterprise_name)
        enterprise_avg_income.push(obj.enterprise_avg_income)

      })
    }

    return {
      enterprise_name,
      enterprise_avg_income
    };
  })
}

// 牦牛养殖与销售-乡镇存栏排行
export const getRankingOfInventoryInYaniuTownship = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 12,
      businessTypeId: 51
    }
  }).then((reponse) => {
    const data = reponse?.data?.data.sort((a, b) => (b.yak_stock - a.yak_stock)).slice(0,10).reverse();
    const township_name = [];
    const yak_stock = [];

    if (data && data.length) {
      data.forEach(obj => {
        township_name.push(obj.township_name)
        yak_stock.push(obj.yak_stock)

      })
    }

    return {
      township_name,
      yak_stock
    };
  })
}

// 牦牛养殖与销售-养殖户年均收益分析
export const getAnnualAverageOfYakFarmers = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 12,
      businessTypeId: 46
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    const statisticalYear = [];
    const avg_income = [];

    if (data && data.length) {
      data.forEach(obj => {
        statisticalYear.push(obj.statisticalYear)
        avg_income.push(obj.avg_income)
      })
    }

    return {
      statisticalYear,
      avg_income
    };
  })
}

// 牦牛养殖与销售-养殖企业年均养殖成本分析
export const getCostAnalysisOfYakBreeding = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 12,
      businessTypeId: 49
    }
  }).then((reponse) => {
    const data = reponse?.data?.data;

    let feed_supp_cost = ''; //  饲料及补饲成本
    let vaccine_medical_cost = ''; // 疫苗及医疗
    let labor_other_cost = ''; // 人工与其他成本

    if (data && data.length) {
      const _data = data[0];
      feed_supp_cost = _data.feed_supp_cost;
      vaccine_medical_cost = _data.vaccine_medical_cost;
      labor_other_cost = _data.labor_other_cost;
    }

    return {
      feed_supp_cost,
      vaccine_medical_cost,
      labor_other_cost
    };
  })
}

// 牦牛养殖与销售-乡镇产值Top5
export const getTop5YakTownshipOutputValues = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 12,
      businessTypeId: 50
    }
  }).then((reponse) => {
    const data = reponse?.data?.data.sort((a, b) => (b.yak_breeding_output_value - a.yak_breeding_output_value)).slice(0, 5).reverse();

    const township_name = [];
    const yak_breeding_output_value = [];
    if (data && data.length) {
      data.forEach(obj => {
        township_name.push(
          obj.township_name
        )
        yak_breeding_output_value
          .push(
            obj.yak_breeding_output_value
          )
      })
    }
    return {
      township_name,
      yak_breeding_output_value,
    };
  })
}

// 产业园物联网监管大屏-园区监控
export const getParkMonitoring = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 11,
      businessTypeId: 106
    }
  }).then((response) => {
    const data = response?.data?.data.sort((a, b) => {
      return dayjs(a.createdTime).valueOf() - dayjs(b.createdTime).valueOf()
    });
    return data;
  })
}

//  产业园物联网监管大屏-园区物联网监控
export const getIoTMonitoringInThePark = (subjectName) => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 11,
      businessTypeId: 111
    }
  }).then((response) => {
    let data = [];

    if (subjectName == '全部' || !subjectName) {
      data = response?.data?.data;
    } else {
      data = response?.data?.data.filter(obj => {
        return obj.subject_name === subjectName;
      });
    }

    const device_type_obj = {};
    if (data && data.length) {
      data.forEach((obj) => {
        if (device_type_obj[obj.device_type]) {
          device_type_obj[obj.device_type].push(obj)
        } else {
          device_type_obj[obj.device_type] = [obj];
        }
      })
    }
    return device_type_obj;
  })
}


export const getTownGrassYield = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 2,
      businessTypeId: 13
    }
  }).then((response) => {
    const data = response?.data?.data;
    return data;
  })
}

export const getTownGrassYield_info = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 2,
      businessTypeId: 18
    }
  }).then((response) => {
    const data = response?.data?.data;
    return data;
  })
}

export const getTownSheepYield = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 4,
      businessTypeId: 61
    }
  }).then((response) => {
    const data = response?.data?.data;
    return data;
  })
}

// 农牧总览点击地图乡镇_乡镇统计
export const getTownshipStatistics = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 1,
      businessTypeId: 116
    }
  }).then((response) => {
    const data = response?.data?.data;
    return data;
  })
}

export const getTownYakYield = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 3,
      businessTypeId: 40
    }
  }).then((response) => {
    const data = response?.data?.data;
    return data;
  })
}


export const getDrmPlots = () => {
  return request({
    url: API_BASICMANAGE_URL + "/FarmStatistics/stat",
    method: "get",
  }).then((response) => {
    const data = response?.data?.landPlots;
    return data;
  })
}

export const getDrmPlotsInfo = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 10,
      businessTypeId: 114
    }
  }).then((response) => {
    const data = response?.data?.data;
    return data;
  })
}

export const getDrmPlotsPlantInfo = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 10,
      businessTypeId: 115
    }
  }).then((response) => {
    const data = response?.data?.data;
    return data;
  })
}

export const getDrmEquipments = () => {
  return request({
    url: API_URL + "/ScreenDisplay",
    method: "get",
    params: {
      screenId: 10,
      businessTypeId: 108
    }
  }).then((response) => {
    const data = response?.data?.data;
    return data;
  })
}

// 获取阈值字段
export const getFillingBusinessTypeTemplate = (businessTypeId) => {
  return request({
    url: API_URL + "/FillingBusinessTypeTemplate/" + businessTypeId,
    method: "get",
  }).then((response) => {
    const data = response?.data?.data;
    return data;
  })
}

// 查询天气接口
export const getWeather = (params) => {
  return request({
    url: API_BASE_URL + "/api/Weather/now",
    method: 'get',
    params
  })
}
