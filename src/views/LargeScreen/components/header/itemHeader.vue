<script>
export default {
  name: "itemHeader"
}
</script>

<script setup>

defineProps({
  title: {
    type: String,
    default: "某某"
  },
  unit: {
    type: String
  }
})
</script>
<template>
    <div class="itemHeader">
        <slot name="customTitle">
            <div class="title">{{ title }}</div>
        </slot>
        <div class="unit">{{ unit }}</div>
    </div>
</template>


<style lang="less" scoped>
.itemHeader {
  background-image: url("@/assets/images/largeScreen/itemHeader.png");
  background-size: 100% auto;
  height: 40px;
  width: 100%;
  padding-left: 70px;
  display: flex;
  align-items: flex-end;
  padding-bottom: 12px;

  > .title {
    font-family: Source Han Sans CN, Source Han Sans CN, serif;
    //font-weight: bold;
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
</style>
