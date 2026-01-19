<!--目前仅作页面布局的装饰-->
<script>
export default {
  name: "IndicatorBottom2"
}
</script>

<script setup>
</script>
<template>
    <div class="indicatorBottom">
    </div>
</template>


<style lang="less" scoped>
.indicatorBottom {
  height: 104px;
  width: 100%;
  position: absolute;
  bottom: 10px;
  left: 0;
  display: flex;
  justify-content: space-between;
  background-image: url("@/assets/images/largeScreen/indicator/bottomBack.png");
  background-size: 101% 104px;
  background-position: center bottom;
  background-repeat: no-repeat;

}
</style>
