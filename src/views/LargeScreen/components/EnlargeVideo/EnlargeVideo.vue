<script>
export default {
  name: "EnlargeVideo"
}
</script>

<script setup>
// import CustomVideoVue from "@/views/LargeScreen/components/video/customVideo.vue";
import HlsVideoContainer from "@/components/HlsVideoContainer.vue";
import {CloseBold} from "@element-plus/icons-vue";

import {hideVideoObj, largeScreenStore} from "@/store/largeScreen.js";

const useLargeScreenStore = largeScreenStore();

const enlargeVideoURL = computed(() => {
  return useLargeScreenStore.EnlargeVideoURL;
})

const clientXY = computed(() => {
  return useLargeScreenStore.clientXY
})

const positionObj = computed(() => {
  if (toCenter.value) {
    return null
  }
  return {left: clientXY.value[0] + 'px', top: clientXY.value[1] + 'px'};
})
const toCenter = ref(false);
const toBig = ref(false);
const closeButtonShow = ref(false);

onMounted(() => {
  nextTick(() => {
    const timer = setTimeout(() => {
      clearTimeout(timer);
      toCenter.value = true;
      const t2 = setTimeout(() => {
        toBig.value = true;
        clearTimeout(t2);
        const t3 = setTimeout(() => {
          clearTimeout(t3);
          closeButtonShow.value = true;
        }, 600)
      }, 600)
    }, 0)
  })
})

const closeFn = () => {
  hideVideoObj?.fn?.();
  hideVideoObj.fn = null;
  toCenter.value = false;
  useLargeScreenStore.changeEnlargeVideo(false);
}

const videoStyle = {
  objectFit: 'contain',
  height: '100%',
  width: '100%'
}
</script>

<template>
    <div class="wrap" @click.stop="closeFn">
        <div class="innerBox" :class="[{toCenter,toBig}]" :style="positionObj">
            <transition name="scale-fade">
                <el-icon class="closeButton" title="关闭" @click="closeFn" v-show="closeButtonShow">
                    <CloseBold/>
                </el-icon>
            </transition>
            <!--            <CustomVideoVue @click.stop="closeFn">-->
            <HlsVideoContainer :controls="true" @click.stop :src="enlargeVideoURL" :videoStyle="videoStyle"/>
            <!--            </CustomVideoVue>-->
        </div>
    </div>
</template>


<style scoped>
.wrap {
    z-index: 1;
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px); /* Safari 支持 */
    background-color: rgba(0, 0, 0, 0.5);
    /*高斯模糊*/

    > .innerBox {
        position: fixed;
        transform: translateX(0%) translateY(-10px);
        width: 300px;
        color: whitesmoke;
        top: 50%;
        left: 50%;
        opacity: 0;
        transition: all 0.6s cubic-bezier(0.55, 0, 0.45, 1);

        > .closeButton {
            position: absolute;
            top: 20px;
            right: 150px;
            color: white;
            font-size: 28px;
            z-index: 1;
            cursor: pointer;
            border-radius: 50%;
            padding: 4px;
            background-color: rgba(0, 0, 0, 0.4);

            &:hover {
                background-color: rgba(0, 0, 0, 0.8);
            }
        }
    }

    > .innerBox.toCenter {
        transform: translateX(-50%) translateY(-50%);
        width: 50%;
        height: 50%;
        opacity: 1;
    }

    > .innerBox.toBig {
        width: 80%;
        height: 80%;
    }

}
</style>
