<script>
export default {
  name: "Teleport_magnify"
}
</script>


<script setup>
import {CloseBold} from "@element-plus/icons-vue";

const props = defineProps({
  toLargeScreen: {
    type: Boolean,
    default: true
  },
  innerPosition_take_effect: {
    type: Boolean,
    required: false
  },
  innerPositionTop: {
    type: Number,
    required: true
  },
  innerPositionLeft: {
    type: Number,
    required: true
  },
  innerWidth: {
    type: Number,
    required: true
  },
  innerHeight: {
    type: Number,
    required: true
  },
  closeButton: {
    type: Boolean,
    required: false
  }
})

const emits = defineEmits(['close'])

const closeFn = () => {
  emits("close");
}

const innerBoxStyle = computed(() => {
  if (props.innerPosition_take_effect) {
    return {
      position: "fixed",
      left: props.innerPositionLeft + 'px',
      top: props.innerPositionTop + 'px',
      width: props.innerWidth + 'px',
      height: props.innerHeight + 'px',
      transform: 'none'
    }
  }
})
</script>

<template>
    <Teleport :disabled="!toLargeScreen" to="#largeScreen" :defer="true">
        <div class="bg" v-show="toLargeScreen" @click="closeFn"></div>
        <div class="innerBox" :class="[{toLargeScreen:toLargeScreen}]" :style="innerBoxStyle">
            <transition name="scale-fade">
                <el-icon class="closeButton" title="关闭" @click="closeFn" v-show="closeButton">
                    <CloseBold/>
                </el-icon>
            </transition>

            <slot></slot>
        </div>
    </Teleport>
</template>

<style lang="less" scoped>

.bg {
  position: absolute;
  z-index: 10;
  width: 100vw;
  height: 100vh;
  backdrop-filter: blur(0.52083vw);
  -webkit-backdrop-filter: blur(0.52083vw);
  background-color: rgba(0, 0, 0, 0.5);
}

.innerBox {
  width: 100%;
  height: 100%;
  position: relative;

  > .closeButton {
    position: absolute;
    top: 16px;
    right: 140px;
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

.innerBox.toLargeScreen {
  //transition: all 0.6s cubic-bezier(0.55, 0, 0.45, 1);
  transition: all 0.6s linear;
  position: fixed;
  height: 80%;
  width: 80%;
  z-index: 10;
  left: 50%;
  top: 50%;
  transform: translateY(-50%) translateX(-50%);

  /* 应用到元素 */
  animation: fadeIn 0.6s ease-in-out;
  /* 保持动画结束后的状态 */
  animation-fill-mode: forwards;
}

/* 定义关键帧动画 */
@keyframes fadeIn {
  0% {
    opacity: 0; /* 开始完全透明 */
  }
  100% {
    opacity: 1; /* 结束完全不透明 */
  }
}

</style>
