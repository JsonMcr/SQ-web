<script>
export default {
  name: "RealTimeMeteorologicalMonitoring"
}
</script>

<script setup>
import air_img from "@/assets/images/largeScreen/indicator/空气.png";
import soil_img from "@/assets/images/largeScreen/indicator/土壤.png";
import { getDERONGMAAirMonitoring, getDERONGMASoilMonitoring } from "@/api/LargeScreen/index.js";

const air_list = [
  {
    name: "光照度",
    number: 75
  },
  {
    name: "空气湿度",
    number: 75
  },
  {
    name: "空气温度",
    number: 10.8,
    class: "warning"
  },
  {
    name: "大气压力",
    number: 100.95
  },
  {
    name: "太阳总辐射",
    number: 0,
    class: "warning"
  },
  {
    name: "总雨量",
    number: 40.0
  },
]

const soil_list = reactive([
  {

    name: "土壤温度",
    number: 75
  },
  {

    name: "土壤湿度",
    number: 75
  },
  {

    // name: "土壤PH值",
    name: "土壤盐分",
    number: 75
  },
  {

    name: "氮",
    number: 75
  },
  {

    name: "磷",
    number: 75
  },
  {

    name: "钾",
    number: 75
  }
])

onMounted(() => {
  getDERONGMASoilMonitoring().then((obj) => {
    soil_list[0].number = obj.soil_temperature;
    soil_list[1].number = obj.soil_humidity;
    soil_list[2].number = obj.soil_salinity;
    soil_list[3].number = obj.nitrogen;
    soil_list[4].number = obj.phosphorus;
    soil_list[5].number = obj.potassium;
  })

  getDERONGMAAirMonitoring().then((obj) => {
    air_list[0].number = obj.illuminance;
    air_list[1].number = obj.air_humidity;
    air_list[2].number = obj.air_temperature;
    air_list[3].number = obj.atmospheric_pressure;
    air_list[4].number = obj.solar_irradiance;
    air_list[5].number = obj.total_precipitation;
  })
})
</script>

<template>
  <div class="realTimeMeteorologicalMonitoring">
    <div class="legendRow">
      <div class="legend legend_1">
        <div class="icon green"></div>
        <div class="name">适宜</div>
      </div>
      <div class="legend legend_2">
        <div class="icon red"></div>
        <div class="name">不适宜</div>
      </div>
    </div>
    <div class="mainBox">
      <div class="row air">
        <div class="itemsType">
          <img :src="air_img" alt="">
          <div class="name">空气</div>
        </div>
        <div class="itemsBox">
          <div class="item" v-for="item in air_list">
            <div class="name">{{ item.name }}</div>
            <div class="number" :class="[item.class]">{{ item.number }}</div>
          </div>
        </div>
      </div>
      <div class="segmentationBox"></div>
      <div class="row soil">
        <div class="itemsType">
          <img :src="soil_img" alt="">
          <div class="name">土壤</div>
        </div>
        <div class="itemsBox">
          <div class="item" v-for="item in soil_list">
            <div class="name">{{ item.name }}</div>
            <div class="number" :class="[item.class]">{{ item.number }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped>
.realTimeMeteorologicalMonitoring {
  width: 100%;
  height: 100%;

  >.legendRow {
    width: 100%;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: end;

    >.legend:not(:last-of-type) {
      padding-right: 10px;
    }

    >.legend {
      display: flex;
      align-items: center;

      >.icon {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        margin-right: 6px;
      }


      >.green {
        background: #0F993D;

      }

      >.yellow {
        background: #FFD930;
      }

        >.red{
            background: rgba(255, 0, 0, 0.85);
        }

      >.name {
        font-family: Source Han Sans CN, Source Han Sans CN, serif;
        font-weight: 400;
        font-size: 12px;
        color: #FFFFFF;
      }
    }
  }

  >.mainBox {
    width: 100%;
    height: calc(100% - 20px);
    display: flex;
    flex-wrap: wrap;
    align-content: space-between;

    >.row {
      width: 100%;
      height: calc(50% - 6px);
      display: flex;

      >.itemsType {
        display: flex;
        flex-direction: column;
        justify-content: center;
        text-align: center;
        padding-left: 14px;
        padding-right: 30px;

        >img {
          width: 50px;
          height: 50px;
        }

        >.name {
          width: 100%;
          font-family: Source Han Sans CN, Source Han Sans CN, serif;
          font-weight: bold;
          font-size: 18px;
          color: #FFFFFF;
        }
      }

      >.itemsBox {
        flex: 1;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        /* 三列 */
        grid-template-rows: repeat(2, 1fr);
        /* 两行 */
        gap: 3px;
        /* 行列间隔都是6px */

        >.item {
          background: rgba(35, 98, 237, 0.2);
          box-shadow: inset 0 0 8px 0 rgba(35, 98, 237, 0.6);
          display: flex;
          flex-direction: column;
          justify-content: center;
          text-align: center;

          >.name {
            font-family: Source Han Sans CN, Source Han Sans CN, serif;
            font-weight: 400;
            font-size: 14px;
            color: rgba(255, 255, 255, 0.8);
            padding-top: 2px;
          }

          >.number {
            font-family: DIN, DIN, serif;
            font-weight: bold;
            font-size: 18px;
            color: #0F993D;

            &.warning {
              color: rgba(255, 0, 0, 0.85);
            }
          }
        }
      }
    }

    >.segmentationBox {
      margin-left: 110px;
      width: calc(100% - 110px);
      height: 2px;
      background: linear-gradient(90deg, rgba(35, 98, 237, 0) 0%, #2E98D4 50%, rgba(35, 98, 237, 0) 100%);
    }
  }
}
</style>
