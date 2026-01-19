<script>
export default {
  name: "ShiquStyleVideo",
}
</script>

<script setup>
import CustomVideoVue from "@/views/LargeScreen/components/video/customVideo.vue";
import Teleport_magnify from "@/components/Teleport_magnify.vue";
import HlsVideoContainer from "@/components/HlsVideoContainer.vue";

const shiqu_video_url = import.meta.env.VITE_API_static_resources_SHIQU_URL;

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
      reactObj.closeButton = true;
      clearTimeout(t2);
      HlsVideoContainerREF.value.videoPlayFn()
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
    HlsVideoContainerREF.value.videoPauseFn()
  }, 600)

}

const HlsVideoContainerREF = shallowRef(null);

</script>
<template>
    <Teleport_magnify
            :to-large-screen="toLargeScreen"
            :inner-position_take_effect="reactObj.innerPosition_take_effect"
            :inner-height="reactObj.innerHeight"
            :inner-width="reactObj.innerWidth"
            :inner-position-left="reactObj.innerPositionLeft"
            :inner-position-top="reactObj.innerPositionTop"
            @close="close_toLargeScreenFn"
    >
        <CustomVideoVue
                :close-button="reactObj.closeButton"
                @close="close_toLargeScreenFn"
        >
            <!--            <video v-if="!hideVideo" :style="{objectFit:'contain' ,height:'100%',width:'auto'}" loop muted-->
            <!--                   autoplay-->
            <!--                   :src="shiqu_video_url" @dblclick="toLargeScreenFn" :controls="toLargeScreen"></video>-->

            <HlsVideoContainer
                    ref="HlsVideoContainerREF"
                    @dblClick="toLargeScreenFn"
                    :src="shiqu_video_url"
                    :autoplay="false"
                    :controls="toLargeScreen"
            />
        </CustomVideoVue>
    </Teleport_magnify>
</template>


<style scoped>

</style>
