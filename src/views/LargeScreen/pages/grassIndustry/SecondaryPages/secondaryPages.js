// 用于集合二级页面的
import varietyStructureAnalysis
  from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/varietyStructureAnalysis.vue";
import grassProcessingAndSales
  from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/grassProcessingAndSales.vue";
// import grasslandEcologicalProtection
//   from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/grasslandEcologicalProtection.vue";
import IndustrialParkLoTSupervision
  from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/IndustrialParkLoTSupervision.vue";
import derongmaAgriculturalPark
  from "@/views/LargeScreen/pages/grassIndustry/SecondaryPages/derongmaAgriculturalPark.vue";

const secondaryPagesList = [
  {
    name: "品种结构分析",
    title: "全县品种结构分析",
    component: markRaw(varietyStructureAnalysis),
    index: 0
  },
  {
    name: "牧草加工销售",
    title: "全县牧草加工与销售分析",
    component: markRaw(grassProcessingAndSales),
    index: 1
  },
  {
    name: "牧草农业园监管",
    title: "德荣马草牧业现代农业园",
    component: markRaw(derongmaAgriculturalPark),
    index: 2
  },
  {
    name: "牧草物联网监管",
    title: "产业园物联网监管",
    component: markRaw(IndustrialParkLoTSupervision),
    index: 3
  },
  // {
  //   name: "牧草生态保护",
  //   title: "全县草场生态保护分析",
  //   component: markRaw(grasslandEcologicalProtection),
  //   index: 4
  // },
]


export default secondaryPagesList;
