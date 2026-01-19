<script>
export default {
  name: "SmartSupervision"
}
</script>

<script setup>
import {getSmartSupervision} from "@/api/LargeScreen/index.js";
import HlsVideoContainer from "@/components/HlsVideoContainer.vue";
import {formatNumber_flot1} from "@/utils/number.js";
import {useEaseInOutSine, useRefreshData} from "@/hook/DigitalAnimation/DigitalAnimation.js";
import Teleport_magnify from "@/components/Teleport_magnify.vue";
import CustomVideo from "@/views/LargeScreen/components/video/customVideo.vue";

const selectValue = ref("");
const video_stream_url = ref("");

const itemList = reactive([
  {
    text: "草地覆盖率",
    number: shallowRef(0),
    unit: "%"
  },
  {
    text: "草地退化区域",
    number: shallowRef(0),
    unit: "万亩"
  }
])
const options = reactive([
  // {
  //   value: '四川省甘孜藏族自治区1',
  //   label: '四川省甘孜藏族自治区1',
  // }
])

let allList = [];

const changeSelectValueFn = (v) => {
  const result = allList.filter(obj => {
    return obj.id === v;
  })

  const [number_source_1, outputValue_1] = useEaseInOutSine(0);
  const [number_source_2, outputValue_2] = useEaseInOutSine(0);

  number_source_1.value = result[0].coverage_rate;
  number_source_2.value = result[0].degraded_area;

  itemList[0].number = outputValue_1;
  itemList[1].number = outputValue_2;
  video_stream_url.value = result[0].video_stream_url;
}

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

const refreshPageData = () => {
  getSmartSupervision().then(_allList => {
    allList = _allList;

    if (!options.length) {
      _allList.forEach(obj => {
        options.push({
          value: obj.id,
          label: obj.subject_name,
        })
      })
    }

    //   默认选中第一个
    selectValue.value = allList[0].id;

    const [number_source_1, outputValue_1] = useEaseInOutSine(0);
    const [number_source_2, outputValue_2] = useEaseInOutSine(0);

    number_source_1.value = allList[0].coverage_rate;
    number_source_2.value = allList[0].degraded_area;
    itemList[0].number = outputValue_1;
    itemList[1].number = outputValue_2;
    video_stream_url.value = allList[0].video_stream_url;
  })
}

useRefreshData(refreshPageData)

</script>
<template>
    <div class="smartSupervision">
        <div class="header">
            <el-select @change="changeSelectValueFn" size="small" class="customSelect" v-model="selectValue"
                       placeholder="请选择"
            >
                <el-option
                        v-for="item in options"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                />
            </el-select>
        </div>
        <div class="videoAndItem">
            <div class="box">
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
                        <HlsVideoContainer v-if="video_stream_url" @dblClick="toLargeScreenFn" :src="video_stream_url"
                                           :controls="toLargeScreen"/>
                    </CustomVideo>
                </Teleport_magnify>
            </div>
            <div class="itemBox">
                <div class="item" v-for="item in itemList">
                    <div class="textBox">{{ item.text }}</div>
                    <div class="valueBox">
                        <span class="v">{{ formatNumber_flot1(item.number) || 0 }}</span>
                        <span class="u">{{ item.unit }}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="less" scoped>
.smartSupervision {
  width: 100%;
  height: 100%;
  padding-bottom: 8px;

  > .header {
    width: 100%;
    height: 30px;
    display: flex;
    justify-content: flex-end;


    :deep(.customSelect) {
      --el-fill-color-blank: rgba(18, 61, 166, 0.3);
      --el-border-color: #0A64EA;
      --el-border-color-hover: #4a90fb;
      --el-text-color-regular: #fff;

      padding-bottom: 2px;
      width: 210px;
      height: 100%;

      .el-select__wrapper {
        font-size: 12px;
        width: 100%;
        height: 100%;

        div {
          height: 100%;
          line-height: 24px;
        }
      }
    }
  }

  > .videoAndItem {
    width: 100%;
    height: calc(100% - 30px);
    display: flex;
    align-items: center;
    justify-content: space-between;

    > .box {
      padding-left: 4px;
      width: calc(100% - 160px);
      height: 100%;
    }

    > .itemBox {
      height: 100%;
      width: 158px;
      display: flex;
      flex-wrap: wrap;
      align-content: space-between;
      padding: 2px 0 2px 0;

      > .item {
        width: 100%;
        height: calc(50% - 5px);
        background: rgba(0, 0, 0, 0);
        box-shadow: inset 0 0 16px 0 #0A64EA;
        border-radius: 0 0 0 0;
        display: flex;
        flex-wrap: wrap;
        align-content: center;

        > .textBox {
          width: 100%;
          font-family: Source Han Sans CN, Source Han Sans CN, serif;
          font-weight: 400;
          font-size: 14px;
          color: #FFFFFF;
          text-align: center;
        }

        > .valueBox {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: flex-end;

          > .v {
            font-family: DIN, DIN, serif;
            font-weight: bold;
            font-size: 20px;
            color: #FFD930;
          }

          > .u {
            font-family: Source Han Sans CN, serif;
            font-weight: bold;
            font-size: 12px;
            color: #FFD930;
          }
        }

      }
    }
  }
}
</style>
