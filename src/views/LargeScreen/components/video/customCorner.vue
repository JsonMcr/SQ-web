<script>
export default {
  name: "cornerBox"
}
</script>

<script setup>
defineProps({
  classList: {
    type: Array,
    default: () => ([])
  }
})
</script>
<template>
    <div class="cornerBox" :class="classList">
        <div class="corner c1"></div>
        <div class="corner c2"></div>
        <div class="corner c3"></div>
        <div class="corner c4"></div>
        <slot>
        </slot>
    </div>
</template>


<style lang="less" scoped>
.cornerBox {
  position: relative;

  > .corner {
    position: absolute;
    width: 6px;
    height: 6px;
    border: 1px solid #1A2ECF;
  }

  > .c1 {
    left: 1px;
    top: 1px;
    border-bottom: transparent;
    border-right: transparent;
  }

  > .c2 {
    right: 1px;
    top: 1px;
    border-bottom: transparent;
    border-left: transparent;
  }

  > .c3 {
    right: 1px;
    bottom: 1px;
    border-top: transparent;
    border-left: transparent;
  }

  > .c4 {
    left: 1px;
    bottom: 1px;
    border-top: transparent;
    border-right: transparent;
  }
}

</style>
