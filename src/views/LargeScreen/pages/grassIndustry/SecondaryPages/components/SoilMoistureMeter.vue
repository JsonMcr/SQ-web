<script>
export default {
  name: "SoilMoistureMeter"
}
</script>

<script setup>
import SecondaryPageHeader from "@/views/LargeScreen/components/header/SecondaryPageHeader.vue";

defineProps({
  title: {
    default: "xxx小型气象站"
  },
  items: {
    default: () => ([
      {}
    ])
  }
})

</script>
<template>
    <div class="smallWeatherStation">
        <SecondaryPageHeader :title="title"/>
        <div class="wrapBox">
            <div class="itemBox" v-for="item in items">
                <div class="messageTxt">{{ item.value }}</div>
                <img :src="item.img" alt="">
                <div class="name">{{ item.name }}</div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.smallWeatherStation {
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, rgba(37, 103, 251, 0) 0%, rgba(37, 103, 251, 0.2) 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 10px;

  > .wrapBox {
    width: 100%;
    height: calc(100% - 24px);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-content: flex-end;

    > .itemBox:nth-child(-n+4) {
      width: calc(100% / 4);
    }

    > .itemBox {
      width: calc(100% / 5);
      text-align: center;
      position: relative;
      margin-top: 20px;

      > .messageTxt {
        font-family: Source Han Sans CN, Source Han Sans CN, serif;
        font-weight: bold;
        font-size: 18px;
        color: #14E5F6;
        //line-height: 10px;
        position: absolute;
        left: 50%;
        top: -10px;
        transform: translateX(-50%);
      }

      > img {
        width: 70%;
        height: auto;
      }

      > .name {
        text-align: center;
        font-family: Source Han Sans CN, Source Han Sans CN, serif;
        font-weight: 400;
        font-size: 14px;
        color: rgba(255, 255, 255, 0.8);
      }
    }
  }
}
</style>
