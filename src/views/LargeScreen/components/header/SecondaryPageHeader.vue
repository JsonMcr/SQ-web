<script>
export default {
  name: "SecondaryPageHeader"
}
</script>

<script setup>

defineProps({
  title: {
    type: String,
    default: "某某"
  },
  unit: {
    type: String
  }
})

const slots = useSlots()

// 计算属性判断插槽是否存在
const hasWarningSlot = computed(() => !!slots.warning)
const hasNormalSlot = computed(() => !!slots.normal)
</script>
<template>
    <div class="secondaryPageHeader">
        <div class="icon"></div>
        <slot name="customTitle">
            <div class="title">{{ title }}</div>
        </slot>
        <!-- 错误状态 -->
        <div v-if="hasWarningSlot" class="unit warning">
            <slot name="warning"></slot>
        </div>
        <!-- 正常状态 -->
        <div v-else-if="hasNormalSlot" class="unit normal">
            <slot name="normal"></slot>
        </div>
        <div v-else class="unit">{{ unit }}</div>
    </div>
</template>


<style lang="less" scoped>
.secondaryPageHeader {
  height: 24px;
  width: 100%;
  display: flex;
  align-items: center;

  > .icon {
    width: 4px;
    height: 16px;
    background: #2362ED;
    border-radius: 2px 2px 2px 2px;
    margin-right: 6px;
  }

  > .title {
    font-family: Source Han Sans CN, Source Han Sans CN, serif;
    font-size: 18px;
    font-weight: bold;
    color: #FFFFFF;
  }

  > .unit {
    font-family: Source Han Sans CN, Source Han Sans CN, serif;
    font-weight: 400;
    font-size: 14px;
    color: #EBF8FF;
  }

  > .warning {
    padding-left: 24px;
    font-family: Source Han Sans CN, Source Han Sans CN, serif;
    font-weight: bold;
    font-size: 18px;
    color: #E83F24;
  }
}
</style>
