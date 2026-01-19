<script>
export default {
  name: "videoListBottom"
}
</script>

<script setup>
import CustomVideo from "@/views/LargeScreen/components/video/customVideo.vue";
import {DArrowRight} from "@element-plus/icons-vue";
import {getFontSize} from "@/utils/em.js";
import Teleport_magnify from "@/components/Teleport_magnify.vue";
import HlsVideoContainer from "@/components/HlsVideoContainer.vue";
// import {useEaseInOutSine} from "@/hook/DigitalAnimation/DigitalAnimation.js";

defineProps({
  list: {
    type: Array,
    default: () => ([])
  }
})
const emits = defineEmits(["close"])

const closeFn = () => [
  emits("close")
]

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
    <div class="videoListBottom ">
        <el-icon class="closeButton" color="#fff" :size="getFontSize(20)" style="cursor: pointer" @click="closeFn">
            <DArrowRight/>
        </el-icon>
        <div class="content thin-scrollbar">
            <div class="itemBox" v-for="url in list">
                <Teleport_magnify
                    :to-large-screen="toLargeScreen"
                    :inner-position_take_effect="reactObj.innerPosition_take_effect"
                    :inner-height="reactObj.innerHeight"
                    :inner-width="reactObj.innerWidth"
                    :inner-position-left="reactObj.innerPositionLeft"
                    :inner-position-top="reactObj.innerPositionTop"
                    @close="close_toLargeScreenFn"
                >
                    <CustomVideo
                        :close-button="reactObj.closeButton"
                        @close="close_toLargeScreenFn"
                    >
                        <HlsVideoContainer v-if="url" @dblClick="toLargeScreenFn" :src="url"
                                           :controls="toLargeScreen"/>
                    </CustomVideo>
                </Teleport_magnify>
                <!--                                <p class="videoName">{{ url }}</p>-->
            </div>
        </div>

    </div>
</template>

<style scoped>
.videoListBottom {
    width: 100%;
    height: 190px;
    padding: 20px 30px 14px 12px;
    background: rgba(0,9,28,0.5);
    position: absolute;
    bottom: 10px;
    left: 0;
    border-radius: 4px;

    > .closeButton {
        position: absolute;
        left: 50%;
        transform: translateX(-50%) rotateZ(90deg);
        top: 2px;
        border-radius: 50%;
        font-weight: bold;
    }

    > .content {
        height: 100%;
        width: 100%;
        overflow-x: auto;
        overflow-y: hidden;
        border-radius: 10px;
        display: flex;

        > .itemBox {
            position: relative;
            width: 260px;
            height: 100%;
            padding-bottom: 20px;
            margin-left: 4px;
            margin-right: 4px;

            > .videoName {
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                text-align: center;
                margin: 0;
                padding: 0;
                font-family: Source Han Sans CN, Source Han Sans CN, serif;
                font-weight: bold;
                font-size: 14px;
                color: #FFFFFF;
            }
        }
    }
}
</style>
