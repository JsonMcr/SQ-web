<script>
export default {
  name: "Button_1"
}
</script>

<script setup>

const props = defineProps({
  txt: {
    default: "xxx",
    type: String
  },
  classNames: {
    type: Array,
    default: () => ([])
  }
})

const emits = defineEmits(["click"])

const click = () => {
  emits("click");
}

</script>
<template>
    <div class="button1" :class="classNames" @click="click">
        <slot>{{ txt }}</slot>
    </div>
</template>


<style scoped>
.button1 {
    display: inline-block;
    font-family: Source Han Sans CN, Source Han Sans CN, serif;
    font-weight: 400;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.8);
    width: 90px;
    height: 30px;
    line-height: 30px;
    text-align: center;
    background-image: url("@/assets/images/largeScreen/Buttons/button1_normal.png");
    background-size: 100% 100%;
    cursor: pointer;
}

.button1.active {
    font-family: Source Han Sans CN, Source Han Sans CN, serif;
    font-weight: bold;
    font-size: 14px;
    color: #FFFFFF;
    background-image: url("@/assets/images/largeScreen/Buttons/button1_active.png");
}
</style>
