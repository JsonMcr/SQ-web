<template>
  <div class="tree-select-container">
    <!-- 搜索框 -->
    <div class="search-container">
      <el-input
        v-model="filterText"
        placeholder="请输入关键字"
        prefix-icon="Search"
        clearable
        @input="handleInput"
      />
    </div>

    <!-- 树形控件 -->
    <el-tree
      ref="treeRef"
      :data="treeData"
      :props="defaultProps"
      :filter-node-method="filterNode"
      :expand-on-click-node="false"
      default-expand-all
      :node-key="fieldNames.id"
      highlight-current
      @node-click="handleNodeClick"
    >
      <template #default="{ node, data }">
        <span class="custom-tree-node">
          <span>{{ node.label }}</span>
          <span class="node-actions">
            <el-button type="primary" size="small" link @click.stop="handleAdd(data)">添加</el-button>
            <el-button type="primary" size="small" link @click.stop="handleEdit(data)">编辑</el-button>
            <el-button type="danger" size="small" link @click.stop="handleDelete(node, data)">删除</el-button>
          </span>
        </span>
      </template>
    </el-tree>

    <!-- 添加/编辑对话框 -->
    <el-dialog v-model="dialogVisible" :title="dialogType === 'add' ? '添加节点' : '编辑节点'" width="30%">
      <el-form :model="form" label-width="80px">
        <el-form-item label="节点名称">
          <el-input v-model="form.label" placeholder="请输入节点名称"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitForm">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ElMessageBox, ElMessage } from 'element-plus'

// 定义props
const props = defineProps({
  // 树形数据，可以从父组件传入
  modelValue: {
    type: Array,
    default: () => []
  },
  // 自定义字段映射
  fieldNames: {
    type: Object,
    default: () => ({
      id: 'id',
      label: 'label',
      children: 'children'
    })
  }
})

// 定义emit事件
const emit = defineEmits(['node-click', 'update:modelValue'])

// 树形控件引用
const treeRef = ref(null)

// 搜索关键字
const filterText = ref('')

// 树形数据
const treeData = ref([])

// 监听props.modelValue变化，更新树数据
watch(() => props.modelValue, (newVal) => {
  if (newVal && newVal.length > 0) {
    treeData.value = newVal
  }
}, { immediate: true, deep: true })

// 树形配置
const defaultProps = {
  children: props.fieldNames.children,
  label: props.fieldNames.label
}

// 对话框显示状态
const dialogVisible = ref(false)

// 对话框类型：add 或 edit
const dialogType = ref('add')

// 表单数据
const form = ref({
  id: null,
  label: '',
  parentId: null
})

// 当前选中的节点
const currentNode = ref(null)

// 监听搜索关键字变化
watch(filterText, (val) => {
  treeRef.value?.filter(val)
})

// 输入框输入事件处理
const handleInput = (value) => {
  filterText.value = value
}

// 过滤节点方法
const filterNode = (value, data) => {
  if (!value) return true
  const label = data[props.fieldNames.label]
  return label && label.toString().includes(value)
}

// 点击树的每个节点触发
const handleNodeClick = (data) => {
  currentNode.value = data
  // 向父组件发送节点点击事件
  emit('node-click', data)
}

// 添加节点
const handleAdd = (data) => {
  dialogType.value = 'add'
  form.value = {
    id: null,
    label: '',
    parentId: data[props.fieldNames.id]
  }
  dialogVisible.value = true
}

// 编辑节点
const handleEdit = (data) => {
  console.log('编辑节点', data)
  dialogType.value = 'edit'
  form.value = {
    id: data[props.fieldNames.id],
    label: data[props.fieldNames.label],
    parentId: null
  }
  dialogVisible.value = true
}

// 删除节点
const handleDelete = (node, data) => {
  ElMessageBox.confirm('确定要删除该节点吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      // 获取父节点
      const parent = node.parent
      const children = parent.data[props.fieldNames.children] || parent.data
      const index = children.findIndex((d) => d[props.fieldNames.id] === data[props.fieldNames.id])
      
      if (index > -1) {
        children.splice(index, 1)
        // 通知父组件数据已更新
        emit('update:modelValue', treeData.value)
        ElMessage.success('删除成功')
      }
    })
    .catch(() => {
      ElMessage.info('已取消删除')
    })
}

// 提交表单
const submitForm = () => {
  if (!form.value.label.trim()) {
    ElMessage.warning('请输入节点名称')
    return
  }

  if (dialogType.value === 'add') {
    // 添加新节点
    const newNode = {
      [props.fieldNames.id]: Date.now(), // 使用时间戳作为临时ID
      [props.fieldNames.label]: form.value.label,
      [props.fieldNames.children]: []
    }

    // 找到父节点并添加子节点
    const addNode = (nodes, parentId) => {
      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i][props.fieldNames.id] === parentId) {
          if (!nodes[i][props.fieldNames.children]) {
            nodes[i][props.fieldNames.children] = []
          }
          nodes[i][props.fieldNames.children].push(newNode)
          return true
        }
        if (nodes[i][props.fieldNames.children] && nodes[i][props.fieldNames.children].length) {
          if (addNode(nodes[i][props.fieldNames.children], parentId)) {
            return true
          }
        }
      }
      return false
    }

    addNode(treeData.value, form.value.parentId)
    ElMessage.success('添加成功')
  } else {
    // 编辑节点
    const updateNode = (nodes) => {
      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i][props.fieldNames.id] === form.value.id) {
          nodes[i][props.fieldNames.label] = form.value.label
          return true
        }
        if (nodes[i][props.fieldNames.children] && nodes[i][props.fieldNames.children].length) {
          if (updateNode(nodes[i][props.fieldNames.children])) {
            return true
          }
        }
      }
      return false
    }

    updateNode(treeData.value)
    ElMessage.success('编辑成功')
  }

  // 通知父组件数据已更新
  emit('update:modelValue', treeData.value)
  dialogVisible.value = false
}
</script>

<style scoped>
.tree-select-container {
  width: 100%;
  height: 100%;
  padding: 16px;
  box-sizing: border-box;
}

.search-container {
  margin-bottom: 16px;
}

.custom-tree-node {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-right: 8px;
}

.node-actions {
  display: none;
}

.el-tree-node__content:hover .node-actions {
  display: flex;
  gap: 8px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>