<script setup>
defineProps({
  foldUp: {
    type: Boolean,
    default: false
  }
})
</script>
<template>
    <div class="mask" :class="{ foldUp: foldUp }">

    </div>
</template>
<style lang="less" scoped>
.mask.foldUp{
    background: /* 上边阴影 */ linear-gradient(to bottom, rgba(0, 0, 0, 0.9) 0%, transparent 200px),
        /* 下边阴影 */ linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 100px),
        /* 左边阴影 */ linear-gradient(to right, rgba(0, 8, 22, 1) 0%, rgba(0, 8, 22, .5) 200px, transparent 580px),
        /* 右边阴影 */ linear-gradient(to left, rgba(0, 8, 22, 1) 0%, rgba(0, 8, 22, .5) 200px, transparent 580px),
        /* 透明背景 */ transparent;
}
.mask {
  position: fixed;
  z-index: 1; //解决遮罩层与地图冲突，地图为0
  width: 100vw;
  height: 100vh;
  top: 0;
  left: 0;
  pointer-events: none !important;

  background: /* 上边阴影 */ linear-gradient(to bottom, rgba(0, 0, 0, 0.9) 0%, transparent 300px),
    /* 下边阴影 */ linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 200px),
    /* 左边阴影 */ linear-gradient(to right, rgba(0, 8, 22, 1) 0%, rgba(0, 8, 22, .5) 450px, transparent 580px),
    /* 右边阴影 */ linear-gradient(to left, rgba(0, 8, 22, 1) 0%, rgba(0, 8, 22, .5) 450px, transparent 580px),
    /* 透明背景 */ transparent;
}
</style>
