<script>
export default {
  name: "townList",
};
</script>

<script setup>
import {onMounted} from "vue";
import {useMapUtil} from "./hooks/useMapUtil";
import commonApi from "@/api/Common/index";

const {flyToTown, flyToHome} = useMapUtil();

const options = ref([]);
const township = ref('')

const onChange = (value) => {
  flyToTown(value);
};

onMounted(() => {
  commonApi.getAddrList({areaId: 1990}).then((res) => {
    const sortArr = res.data.value.sort((a, b) => a.Order - b.Order)

    const data = sortArr.map((item) => {
      return {
        value: item.AreaName,
        label: item.AreaName,
      };
    });
    options.value = data;
  });
});

const flyToHomeFn =()=>{
    flyToHome();
    township.value = '';
}
</script>
<template>
    <el-space class="select-box">
        <el-select v-model="township" @change="onChange" placeholder="乡镇筛选" class="town-select"
                   popper-class="town-select-popper" :show-arrow="false">
            <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
        <el-button class="el-select__wrapper" icon="House" @click="flyToHomeFn"></el-button>
    </el-space>
</template>

<style scoped lang="less">
.select-box {

}

/* 选择框透明 */
.town-select {
  width: 140px;
  //:global(.el-select__wrapper) {
  //  background: rgba(0, 9, 28, 0.3) !important;
  //  border: 2px solid rgb(28 46 203) !important;
  //  color: #fff;
  //  box-shadow: unset !important;
  //}

  color: white;
  --el-input-text-color: #fff;
}

:deep(.el-select__wrapper) {
  background: rgba(0, 9, 28, 0.3) !important;
  border: 2px solid rgb(28 46 203) !important;
  color: #fff;
  box-shadow: unset !important;
  font-size: 14px;
  gap: 6px;
  line-height: 24px;
  min-height: 32px;
  padding: 4px 12px;
}

</style>
<style>
.town-select-popper {
    background: rgba(0, 9, 28, 0.3) !important;
    border: 0px solid rgba(255, 255, 255, 0.3) !important;

    .el-select-dropdown__item {
        padding-top: 5px !important;
        padding-bottom: 5px !important;
        background: transparent !important;
        color: #fff;
    }

    /* hover 高亮 */

    .el-select-dropdown__item:hover {
        background: rgb(57 85 255 / 40%) !important;
    }

    /* 选中项 */

    .selected {
        background: rgba(255, 255, 255, 0.25) !important;
        color: #fff;
    }
}
</style>
