<template>
  <div class="pagination-container">
    <el-pagination
        size="small"
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="pageSizeOptions"
        :total="total"
        :layout="layout"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        background
    />
  </div>
</template>

<script setup>
// 定义组件的 props
const props = defineProps({
  // 总条数
  total: {
    type: Number,
    default: 0,
    required: true
  },
  // 当前页码
  currentPage: {
    type: Number,
    default: 1
  },
  // 每页显示条数
  pageSize: {
    type: Number,
    default: 10
  },
  // 可选的每页显示条数
  pageSizeOptions: {
    type: Array,
    default: () => [10, 20, 50, 100]
  },
  // 分页组件布局
  layout: {
    type: String,
    default: 'total, sizes, prev, pager, next, jumper'
  },
  // 是否显示跳转页码输入框
  showJumper: {
    type: Boolean,
    default: true
  }
})
// 定义组件的事件
/**
 * @event update:currentPage 当前页码变化时触发
 * @property {number} val - 新的页码
 * @event update:pageSize 每页显示条数变化时触发
 * @property {number} val - 新的每页显示条数
 * @event size-change 每页显示条数变化时触发
 * @property {number} val - 新的每页显示条数
 * @event current-change 页码变化时触发
 * @property {number} val - 新的页码
 */
const emit = defineEmits(['update:currentPage', 'update:pageSize', 'size-change', 'current-change'])

// 响应式数据
const currentPage = ref(props.currentPage)
const pageSize = ref(props.pageSize)

// 监听 props 变化
watch(() => props.currentPage, (newVal) => {
  currentPage.value = newVal
})

watch(() => props.pageSize, (newVal) => {
  pageSize.value = newVal
})

// 计算总页数
const totalPages = computed(() => {
  return Math.ceil(props.total / props.pageSize)
})

// 处理每页显示条数变化
const handleSizeChange = (val) => {
  pageSize.value = val
  emit('update:pageSize', val)
  emit('size-change', val)
  // 如果当前页码超出最大页码，则重置为第一页
  if (currentPage.value > totalPages.value) {
    currentPage.value = 1
    emit('update:currentPage', 1)
    emit('current-change', 1)
  }
}

// 处理页码变化
const handleCurrentChange = (val) => {
  currentPage.value = val
  emit('update:currentPage', val)
  emit('current-change', val)
}
</script>

<style scoped lang="less">
.pagination-container {
  display: flex;
  flex-direction:row-reverse;
  padding: 5px 0;
}
</style>
