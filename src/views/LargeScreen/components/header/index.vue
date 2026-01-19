<template>
    <div class="header no-select ">
        <div class="weather">
            <!--            <img class="img" src="../../../../assets/images/largeScreen/weather.png" alt="">-->
            <img class="img" :src="weatherObj.weather_pic" alt="">
            <span class="txt">
<!--                {{ weatherTxt }}-->
                天气:
                {{ weatherObj.weather || '-' }} &nbsp&nbsp
                温度:
                {{ weatherObj.temperature || '-' }} ℃
            </span>
        </div>
        <div class="mainTitle">
            <div class="h1">石渠县农牧产业大脑</div>
<!--            <div class="h2">Shiqu County Agricultural and Animal Husbandry Industry Brain</div>-->
        </div>

        <div class="date">
            {{ dateForMate }}
        </div>
    </div>
</template>
<script setup>
import {dayjs} from 'element-plus';
import {getWeather} from "@/api/LargeScreen/index.js";


const weatherTxt = ref("晴转多云 10~20℃");
const dateForMate = ref("");

const weatherObj = reactive({
  weather: "",
  weather_pic: "",
  temperature: "",
})
let timer = null;

function getDate() {
  dateForMate.value = dayjs().format("YYYY-MM-DD HH:mm:ss")
  timer = setInterval(() => {
    dateForMate.value = dayjs().format("YYYY-MM-DD HH:mm:ss")
  }, 1000)
}

let weatherTimer = null;
const SIX_HOURS = 6 * 60 * 60 * 1000; // 21600000毫秒
onMounted(() => {
  getDate();
  getWeatherFn();
  weatherTimer = setTimeout(() => {
    getWeatherFn()
  }, SIX_HOURS);
})

onUnmounted(() => {
  clearInterval(timer);
  clearInterval(weatherTimer);
})

const getWeatherFn = () => {
  getWeather({
    lng: 98.228,
    lat: 33.0735,
    needMoreDay: 0,
    needIndex: 0,
    needHourData: 0,
    need3HourForcast: 0,
    needAlarm: 0,
  }).then((data) => {
    if (data.statusText === 'OK') {
      const nowWeather = data.data.data.now;
      weatherObj.weather = nowWeather.weather;
      weatherObj.weather_pic = nowWeather.weather_pic;
      weatherObj.temperature = nowWeather.temperature;
    }
  })
}
</script>

<style scoped lang="less">
.header {
  width: 100vw;
  height: 120px;
  background-image: url("@/assets/images/largeScreen/header.png");
  background-repeat: no-repeat;
  background-size: 100% auto;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  padding: 0 20px 0 20px;
  pointer-events: none;
  // 注意这个代码为了让 map 地图能够不被事件遮挡直接设置了这个盒子为   pointer-events: none; 。可能会带来风险。

  * {
    pointer-events: auto; // 让这个盒子的后代事件正常相应。
  }

  > .mainTitle {
    position: absolute;
    top: 16px;
    left: 50%;
    transform: translateX(-50%);
    width: 380px;

    > .h1 {
      font-family: Source Han Sans CN, Source Han Sans CN;
      font-weight: bolder;
      font-size: 34px;
      letter-spacing: 7px;
      text-align: center;
      font-style: normal;
      text-transform: none;
      background: linear-gradient(180deg, #FFFFFF 42%, #0A64EA 100%);
      /* 设置字体透明 */
      color: transparent;
      /* 使用 -webkit-background-clip 属性将背景剪裁至文本形状 */
      -webkit-background-clip: text;
      /* 非Webkit内核浏览器需要使用标准前缀 */
      background-clip: text;
    }

    > .h2 {
      font-family: Source Han Sans CN, Source Han Sans CN;
      font-weight: 400;
      font-size: 12px;
      text-align: center;
      font-style: normal;
      text-transform: none;
      background: linear-gradient(180deg, #FFFFFF 42%, #0A64EA 100%);
      /* 设置字体透明 */
      color: transparent;
      /* 使用 -webkit-background-clip 属性将背景剪裁至文本形状 */
      -webkit-background-clip: text;
      /* 非Webkit内核浏览器需要使用标准前缀 */
      background-clip: text;
    }
  }

  > .weather {
    font-family: Source Han Sans CN, Source Han Sans CN;
    font-weight: 400;
    font-size: 16px;
    color: #EBF8FF;
    text-align: left;
    font-style: normal;
    text-transform: none;
    display: flex;
    align-items: center;
    position: absolute;
    top: 16px;
    left: 10px;

    > .img {
      width: 20px;
      height: auto;
    }

    > .txt {
      padding-left: 10px;
    }
  }

  > .date {
    font-family: DIN Black, DIN Black;
    font-weight: 600;
    font-size: 16px;
    color: #EBF8FF;
    text-align: right;
    font-style: normal;
    text-transform: none;
    position: absolute;
    top: 16px;
    right: 10px;
  }
}
</style>

<style>
div,
p {
    padding: 0;
    box-sizing: border-box;
}
</style>
