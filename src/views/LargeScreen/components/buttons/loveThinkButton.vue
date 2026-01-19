<script>
export default {
  name: "loveThinkButton"
}
</script>

<script setup>
// import {largeScreenStore} from "@/store/largeScreen.js";

// const useLargeScreenStore = largeScreenStore();
const emits = defineEmits(["click"])

const clickFn = () => {
  emits("click", true)
}
</script>
<template>
    <div class="loveThinkButton" @click="clickFn">
        <div class="b1 button"></div>
        <div class="b2 button"></div>
        <div class="cattle button"></div>
    </div>
</template>


<style scoped>


.loveThinkButton {
    width: 100px;
    height: 100px;
    opacity: 0.9;
    transition: opacity 200ms linear;
    position: absolute;
    bottom: 200px;
    left: 10px;
    cursor: pointer;
    overflow: hidden;

    > .button {
        width: 100%;
        height: 100%;
        background-size: 100% 100%;
        background-position: center center;
        background-repeat: no-repeat;
        position: absolute;
        left: 0;
        top: 0;
    }

    > .b1 {
        background-image: url("@/assets/images/largeScreen/loveThinkButton/1.png");
        will-change: transform;
        animation: spin 10s linear infinite;
    }

    > .b2 {
        background-image: url("@/assets/images/largeScreen/loveThinkButton/2.png");
        will-change: transform;
        animation: spin 10s linear infinite reverse;
    }

    > .cattle {
        background-image: url("@/assets/images/largeScreen/loveThinkButton/cattle.png");
        background-position: center center;
        background-size: 80% 80%;
    }
}

.loveThinkButton:hover {
    opacity: 1;
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
}
</style>
