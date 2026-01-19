<script>
export default {
  name: "EnlargeVideo2"
}
</script>


<script setup>
const isToScreen = ref(false);
const toScreenFn = () => {
  isToScreen.value = !isToScreen.value;
}

</script>
<template>
    <div class="placeholderBox">
        <div class="bg" :class="[{isToScreen}]"></div>
        <div class="innerBox" :class="[{isToScreen}]" @dblclick.stop="toScreenFn">
            <slot></slot>
        </div>
    </div>
</template>


<style lang="less" scoped>
.placeholderBox {
  width: 100%;
  height: 100%;
  position: relative;

  > .bg {
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;
    transition: all 0.6s cubic-bezier(0.55, 0, 0.45, 1);

    &.isToScreen {
      position: fixed;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px); /* Safari 支持 */
      background-color: rgba(0, 0, 0, 0.5);
    }
  }

  > .innerBox {
    width: 100%;
    height: 100%;
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translateX(-50%) translateY(-50%);
    transition: all 0.6s cubic-bezier(0.55, 0, 0.45, 1);

    &.isToScreen {
      position: fixed;
      width: 70%;
      height: 70%;
      left: 50%;
      top: 50%;
      transform: translateX(-50%) translateY(-50%);
    }
  }
}
</style>
