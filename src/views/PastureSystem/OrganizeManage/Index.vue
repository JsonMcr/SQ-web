<template>
   <div class="sqContainer">
      <TreeSelect v-model="treeData" :field-names="fieldNames" @node-click="handleNodeClick" />
   </div>
</template>
<script setup>
import TreeSelect from '@/components/TreeSelect.vue'

const treeData = ref([])// 组织树数据
// 组织树，适配后端字段
const fieldNames = {
  id: 'a',
  label: 'b',
  children: 'c'
}

onMounted(() => {
   loadTreeData()// 组件挂载时加载组织树
})

// 加载组织树
const loadTreeData = () => {
//   api.getTreeData().then(res=>{
    treeData.value = [
      {
        a: 1,
        b: '一级 1',
        c: [
          {
            a: 4,
            b: '二级 1-1',
            c: [
              {
                a: 9,
                b: '三级 1-1-1'
              }
            ]
          }
        ]
      },
      {
        a: 2,
        b: '一级 2',
        c: [
          {
            a: 5,
            b: '二级 2-1'
          },
          {
            a: 6,
            b: '二级 2-2'
          }
        ]
      }
    ]
//   })
}

// 点击树的每个节点触发
const handleNodeClick = (data) => {
   console.log(data)
}

</script>

<style scoped lang="less">
  
</style>
