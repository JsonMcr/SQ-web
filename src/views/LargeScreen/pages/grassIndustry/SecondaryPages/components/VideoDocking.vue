<script>
export default {
  name: "VideoDocking"
}
</script>


<script setup>
// import placeholder from "@/assets/images/largeScreen/CameraStatistics/占位.png"
import placeholder from "@/assets/images/largeScreen/CameraStatistics/videoPlaceholder.png"
import HlsVideoContainer from "@/components/HlsVideoContainer.vue";
import Teleport_magnify from "@/components/Teleport_magnify.vue";
import CustomVideo from "@/views/LargeScreen/components/video/customVideo.vue";

const props = defineProps({
  cameraURL: {
    type: String,
    default: ""
  },
  title: {
    type: String,
    default: "XXXXX乡镇监控"
  }
})

const toLargeScreen = ref(false);

const toLargeScreenFn = (react) => {
  if (toLargeScreen.value) return; // 应方法则不需要再次方法
  toLargeScreen.value = true;
  reactObj.innerPositionTop = react.top;
  reactObj.innerPositionLeft = react.left;
  reactObj.innerWidth = react.width;
  reactObj.innerHeight = react.height;
  reactObj.innerPosition_take_effect = true;

  const timer = setTimeout(() => {
    clearTimeout(timer);
    reactObj.innerPosition_take_effect = false; // 600ms 之后取消句柄的样式，是的组件内的放大定位生效。
    const t2 = setTimeout(() => {
      reactObj.closeButton = true; // 按钮延迟打开
      clearTimeout(t2);
    }, 600)
  }, 600)
}

const reactObj = reactive({
  innerPositionTop: 0,
  innerPositionLeft: 0,
  innerWidth: 0,
  innerHeight: 0,
  innerPosition_take_effect: false,
  closeButton: false
})

const close_toLargeScreenFn = () => { // 关闭放大
  reactObj.innerPosition_take_effect = true;
  reactObj.closeButton = false;
  const timer = setTimeout(() => {
    toLargeScreen.value = false;
    reactObj.innerPosition_take_effect = false;
    clearTimeout(timer);
  }, 600)

}
</script>
<template>
    <div class="videoDocking">
        <div class="videoBox">
            <!--            video-->
            <Teleport_magnify
                    :to-large-screen="toLargeScreen"
                    @close="close_toLargeScreenFn"
                    :inner-position_take_effect="reactObj.innerPosition_take_effect"
                    :inner-height="reactObj.innerHeight"
                    :inner-width="reactObj.innerWidth"
                    :inner-position-left="reactObj.innerPositionLeft"
                    :inner-position-top="reactObj.innerPositionTop"
                    v-if="cameraURL"
            >
                <CustomVideo
                        :close-button="reactObj.closeButton"
                        @close="close_toLargeScreenFn"
                >
                    <HlsVideoContainer
                            v-if="cameraURL"
                            @dblClick="toLargeScreenFn"
                            :src="cameraURL"
                            :controls="toLargeScreen"
                    />
                </CustomVideo>
            </Teleport_magnify>
            <img v-else :src="placeholder" alt="">
        </div>
        <div class="rowBox">{{ title }}</div>
    </div>
</template>


<style scoped>
.videoDocking {
    width: 100%;
    height: 100%;

    > .videoBox {
        position: relative;
        width: 100%;
        height: calc(100% - 40px);
        /*background: rgba(255, 255, 255, 0.33);*/
        background: #1B212F;
        display: flex;
        justify-content: center;
        align-items: center;

        > img {
            width: 60px;
            /*height: 100px;*/
            object-fit: cover;
        }
    }

    > .rowBox {
        height: 40px;
        background-color: #091C48;
        text-align: center;
        line-height: 38px;
        background-image: url("@/assets/images/largeScreen/CameraStatistics/viodeRow.png");
        background-size: 80% auto;
        background-repeat: no-repeat;
        background-position: center center;

        font-family: Source Han Sans CN, Source Han Sans CN, serif;
        font-weight: bold;
        font-size: 16px;
        color: #FFFFFF;
    }
}
</style>
