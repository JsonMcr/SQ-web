<script>
export default {
  name: "PlotDetailsPopup"
}
</script>

<script setup>
import {CloseBold} from "@element-plus/icons-vue";


const emits = defineEmits(["close"])
const closeFn = () => {
  emits("close")
}
</script>

<template>
    <div class="plotDetailsPopup">
        <div class="contentBox">
            <div class="header">
                <div class="title">牧草长势记录</div>
                <el-icon class="closeButton" title="关闭" @click="closeFn">
                    <CloseBold/>
                </el-icon>
            </div>
            <div class="timesBox thin-scrollbar">
                <div class="itemBox">
                    <div class="imgBox"></div>
                    <div class="message">
                        <div class="title">某某农作物</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.plotDetailsPopup {
  background-color: rgba(0, 0, 0, 0.3);
  left: 0;
  right: 0;
  bottom: 0;
  top: 0;
  position: fixed;
  z-index: 10;

  > .contentBox {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translateX(-50%) translateY(-50%);
    width: 1200px;
    height: 600px;
    background: #040B17;
    border: 1px solid #2260EC;
    border-radius: 6px;
    padding: 0 20px 20px 20px;

    > .header {
      width: 100%;
      height: 43px;
      background-image: url("@/assets/images/largeScreen/headerBG_2.png");
      background-position: center center;
      background-repeat: no-repeat;
      background-size: auto 100%;
      position: relative;

      > .title {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translateX(-50%) translateY(-50%);
        font-family: Source Han Sans CN;
        font-weight: 600;
        font-size: 18px;
        color: #E5EBFF;
        background: linear-gradient(0deg, #99D0FF 0%, #FFFFFF 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      > .closeButton {
        position: absolute;
        top: 6px;
        right: 6px;
        color: white;
        font-size: 26px;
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

    > .timesBox {
      width: 100%;
      height: calc(100% - 43px);
      display: flex;
      flex-wrap: wrap;

      > .itemBox {
        width: 50%;
        color: white;
      }
    }
  }
}
</style>
