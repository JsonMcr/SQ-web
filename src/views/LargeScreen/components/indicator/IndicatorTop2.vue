<script>
export default {
  name: "IndicatorTop2"
}
</script>

<script setup>
import {formatNumber_flot1} from "@/utils/number.js";

defineProps({
  outputValueData: {
    type: Object,
    default: () => ({})
  },
  list: {
    type: Object,
    default: () => (
      []
    )
  }
})

</script>

<template>
    <div class="indicatorTop">
        <div class="itemBox" v-for="item in list">
            <div class="valueBox">
                <div class="txt">{{ item.txt }}</div>
                <div class="value">
                    {{ formatNumber_flot1(outputValueData[item.key]) || item.value }}
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.indicatorTop {
  width: 100%;
  height: 60px;
  position: absolute;
  top: 38px;
  left: 0;
  display: flex;
  justify-content: center;
  padding: 0 10px 0 10px;

  > .itemBox {
    height: 100%;
    display: flex;
    align-items: center;
    margin: 0 30px 0 30px;

    > .valueBox {
      > .txt {
        font-family: Source Han Sans CN, Source Han Sans CN, serif;
        //font-weight: bold;
        font-size: 16px;
        color: #FFFFFF;
      }

      > .value {
        font-family: DIN, DIN, serif;
        //font-weight: bold;
        font-size: 36px;
        color: #FFD930;
        text-align: center;
      }
    }
  }
}
</style>
