<script>
export default {
  name: "IndustrialParkLoTSupervision_buttonList"
}
</script>

<script setup>
const props = defineProps({
  buttonList: {
    type: Array,
    default: () => [
      {
        subject_name: "全部"
      },
      {
        subject_name: "德荣马乡石渠现代草业园"
      },
      {
        subject_name: "石渠普公坝牦牛产业园区"
      },
      {
        subject_name: "石渠县牦峰农产品公司"
      },
      {
        subject_name: "高原之宝奶制品加工园区"
      },
      {
        subject_name: "天边牧场藏系绵羊养殖园区"
      },
      {
        subject_name: "邓玛观光生态农业科技示范园"
      },
      {
        subject_name: "甘孜州藏牛生态牧业有限公司"
      },
    ]

  }
})

const emits = defineEmits(["sendCameraObj"])
const button_active_index = ref(0);
const buttonClickFn = (index) => {
  button_active_index.value = index;
  emits('sendCameraObj', props.buttonList[index]);
}
</script>
<template>
    <div class="buttonListBox">
        <div class="button"
             :class="[{active:button_active_index === index}]"
             v-for="(obj,index) in buttonList"
             @click="buttonClickFn(index)"
        >
            {{ obj.subject_name }}
        </div>
    </div>
</template>


<style lang="less" scoped>
.buttonListBox {
  width: 100%;
  height: 40px;
  display: flex;
  justify-content: center;
  gap: 10px;

  > .button {
    background: rgba(35, 98, 237, 0.2);
    border: 1px solid #2362ED;
    height: 40px;
    text-align: center;
    line-height: 38px;
    cursor: pointer;
    font-family: Source Han Sans CN, Source Han Sans CN, serif;
    font-weight: 400;
    font-size: 16px;
    color: #FFFFFF;
    padding: 0 14px 0 14px;
    transition: all 0.2s ease;

    &:hover {
      background: rgba(248, 197, 65, 0.2);
      border: 1px solid rgba(248, 197, 65, 0.4);
    }
  }

  > .button.active {
    height: 40px;
    background: rgba(248, 197, 65, 0.4);
    border: 1px solid #F8C541;
  }
}

</style>
