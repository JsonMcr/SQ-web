<template>
    <div class="largeScreen" id="largeScreen">
        <!--        地图的布局-->
        <!-- <LeafletMapBox/> -->
        <!--        用于遮罩没有其他功能-->
        <MaskVue/>
        <!--      挂载地图的dom-->
        <div id="map-container1" class="map-container"></div>
        <TownList class="town-list"/>
        <!--        留给页面切换的内容-->
        <div class="viewPage">
            <router-view v-slot="{ Component }">
                <component :is="Component"></component>
            </router-view>
        </div>

        <!--        头部标题大部分是通用的-->
        <HeaderVue/>
        <!--        主题的导航-->
        <Navigation/>

        <!--        放大之后的 video-->
        <transition name="scale-fade-onlyLeave">
            <EnlargeVideo v-if="enlargeVideoShow"/>
        </transition>
    </div>
</template>
<script setup>
import HeaderVue from "./components/header/index.vue";
import MaskVue from "./components/Mask/index.vue";
import Navigation from "@/views/LargeScreen/components/Navigation/index.vue";
// import LeafletMapBox from "@/views/LargeScreen/components/MapBox/LeafletBox/leafletMapBox.vue";
import EnlargeVideo from "@/views/LargeScreen/components/EnlargeVideo/EnlargeVideo.vue";

import {largeScreenStore} from "@/store/largeScreen.js";

// 引入mars3d的hook，必须再次引入，保证内部provide('mars3dMapInstance')正常被用于子组件
import {useMars3dMap} from "@/views/LargeScreen/components/MapBox/Mars3dBox/hooks/useMars3dMap";
import TownList from "./components/MapBox/Mars3dBox/TownList.vue";

useMars3dMap({id: "map-container1"}, false);

const useLargeScreenStore = largeScreenStore();

const enlargeVideoShow = computed(() => {
  return useLargeScreenStore.EnlargeVideoShow;
});
</script>

<style scoped lang="less">
.largeScreen {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;

  > .viewPage {
    z-index: 1;
    position: absolute;
    left: 0;
    top: 106px;
    right: 0;
    bottom: 0;
    overflow: hidden;
    //background: rgba(211, 215, 222, 0.27);
    pointer-events: none;
    // 注意这个代码为了让 map 地图能够不被事件遮挡直接设置了这个盒子为   pointer-events: none; 。可能会带来风险。

    > * {
      pointer-events: auto; // 让这个盒子的后代事件正常相应。
    }
  }

  //  用于解决地图弹窗的样式自适应情况，
  @import "./css/index.less";
}
</style>

<style lang="less">
//统一这个类名的页面布局
.middleBox {
  position: absolute;
  left: 420px;
  top: 40px;
  bottom: 0;
  right: 420px;

  > * {
    pointer-events: auto; // 让这个盒子的后代事件正常相应。

    -webkit-user-select: none; /* Chrome, Safari, Opera */
    -moz-user-select: none; /* Firefox */
    -ms-user-select: none; /* Internet Explorer/Edge */
    user-select: none; /* 标准语法 */
  }
}

.scale-fade-onlyLeave-leave-active {
  transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.scale-fade-onlyLeave-leave-to {
  opacity: 0;
  transform: scale(0.5);
}

.scale-fade-enter-active,
.scale-fade-leave-active {
  transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.scale-fade-enter-from {
  opacity: 0;
  transform: scale(0.5);
}

.scale-fade-leave-to {
  opacity: 0;
  transform: scale(0.5);
}

.swipe-up-enter-active,
.swipe-up-leave-active {
  transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.swipe-up-enter-from {
  opacity: 0;
  transform: translateY(80%);
}

.swipe-up-leave-to {
  opacity: 0;
  transform: translateY(80%);
}

.side-slip-enter-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.side-slip-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 1, 1);
}

.side-slip-enter-from {
  opacity: 0.9;
  transform: translateX(-100%);
}

.side-slip-leave-to {
  opacity: 0.9;
  transform: translateX(100%);
}

.town-list {
  position: absolute;
  left: 22vw;
  top: 13.08333vw;
  z-index: 1;
}

.map-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
}

//  上下滑动
.swipe-up-enter-active,
.swipe-up-leave-active {
  transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.swipe-up-enter-from {
  opacity: 0;
  transform: translateY(80%);
}

.swipe-up-leave-to {
  opacity: 0;
  transform: translateY(80%);
}

// 淡入淡出。
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease-in-out;
}

.fade-enter-from {
  opacity: 0;
}

.fade-leave-to {
  opacity: 0;
}
</style>
