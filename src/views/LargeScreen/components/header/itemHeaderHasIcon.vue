<script>
export default {
  name: "itemHeaderHasIcon"
}
</script>

<script setup>
import rightIcon from "@/assets/images/largeScreen/rightIcon2.png"

const imgUrl = rightIcon;
defineProps({
  title: {
    type: String,
    default: "某某"
  },
  unit: {
    type: String
  }
})

const emits = defineEmits(["clickRightIcon"])


const clickRightIcon = () => {
  emits("clickRightIcon")
}
</script>
<template>
    <div class="itemHeaderHasIcon">
        <div class="left">
            <slot name="customTitle">
                <div class="title">{{ title }}</div>
            </slot>
            <div class="unit">{{ unit }}</div>
        </div>
        <div class="right icon" @click="clickRightIcon">
            <slot>
                <img :src="imgUrl" alt="">
            </slot>
        </div>
    </div>
</template>


<style lang="less" scoped>
.itemHeaderHasIcon {
  background-image: url("@/assets/images/largeScreen/itemHeader.png");
  background-size: 100% auto;
  height: 40px;
  width: 100%;
  padding-left: 70px;
  padding-right: 30px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding-bottom: 12px;

  > .left {
    display: flex;
    align-items: flex-end;

    > .title {
      font-family: Source Han Sans CN, Source Han Sans CN, serif;
      font-weight: bold;
      font-size: 18px;
      color: #EBF8FF;
    }

    > .unit {
      font-family: Source Han Sans CN, Source Han Sans CN, serif;
      font-weight: 400;
      font-size: 14px;
      color: #EBF8FF;
    }
  }

  > .right {
    width: 16px;
    height: 26px;
    cursor: pointer;
    display: flex;
    align-items: flex-end;
    position: relative;

    img {
      position: absolute;
      width: auto;
      height: 100%;
      object-fit: fill;
      animation: moveLeftRight 1.5s ease-in-out infinite;
    }
  }
}

@keyframes moveLeftRight {
  0%, 100% {
    //transform: translateX(-50%);
    opacity: 0.6;
  }
  50% {
    //transform: translateX(0%);
    opacity: 1;
  }
}
</style>
