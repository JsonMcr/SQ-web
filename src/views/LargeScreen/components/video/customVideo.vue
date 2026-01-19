<script>
export default {
  name: "customVideo"
}
</script>

<script setup>
import img from "@/assets/images/视频占位.png"
import {CloseBold} from "@element-plus/icons-vue";


const props = defineProps({
  imgUrl: {
    type: String,
    default: img
  },
  closeButton: {
    type: Boolean,
    default: false
  },
  isShowCameraName: {
    type: Boolean,
    default: false
  },
  camera_name: {
    type: String,
    default: ""
  }
})

const emits = defineEmits(['close'])

const closeFn = () => {
  emits("close");
}

</script>
<template>
    <div class="customVideoBox">
        <div class="box">
            <transition name="scale-fade">
                <el-icon class="closeButton" title="关闭" @click="closeFn" v-show="closeButton">
                    <CloseBold/>
                </el-icon>
            </transition>
            <div class="corner c1"></div>
            <div class="corner c2"></div>
            <div class="corner c3"></div>
            <div class="corner c4"></div>
            <slot>
                <img :src="imgUrl" alt="">
            </slot>
            <div class="videoName" v-if="isShowCameraName">{{ camera_name }}</div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.customVideoBox {
  width: 100%;
  height: 100%;
  padding: 1px;
  position: relative;
  overflow: hidden;
  display: flex;
  justify-content: center;

  > .box {
    padding: 4px;
    position: relative;

    > .closeButton {
      position: absolute;
      top: 16px;
      right: 20px;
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

    > .corner {
      position: absolute;
      width: 12px;
      height: 12px;
      border: 2px solid #1A2ECF;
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


    img {
      width: auto;
      height: 100%;
      object-fit: contain;
    }

    > .videoName {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 26px;
      background: rgba(0, 0, 0, 0.5);
      font-family: Source Han Sans CN, Source Han Sans CN, serif;
      font-weight: bold;
      font-size: 14px;
      color: #FFFFFF;
      line-height: 22px;
      text-align: center;
    }
  }

}
</style>
