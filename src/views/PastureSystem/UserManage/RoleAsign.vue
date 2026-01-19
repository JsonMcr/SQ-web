<template>
    <el-dialog v-model="roleModel" append-to-body title="角色分配" width="600" @open="initFn" :close-on-click-modal="false">
        <el-divider style="margin: 0 0 20px 0;" />
        <el-transfer
            v-model="selectedRoles"
            filterable
            :filter-method="filterMethod"
            filter-placeholder="请输入关键字"
            :data="allRoles"
            :titles="['可选角色', '已选角色']"
            :format="{
                noChecked: '${total}',
                hasChecked: '${checked}/${total}'
            }"
        />
        <el-divider style="margin: 0;" />
        <template #footer>
            <span class="dialog-footer">
                <el-button @click="roleModel = false">取消</el-button>        
                <el-button type="primary" @click="save">保存</el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup>
import { ElMessage } from 'element-plus'

const roleModel = ref(false)//弹框变量
const allRoles = ref([])//所有可选角色
const selectedRoles = ref([])// 已选择的角色

// 打开弹框
const showDialog = (rowData) => {
    // 设置用户已有的角色
    // selectedRoles.value = rowData.userRoles.map(role => role.key || role)
    roleModel.value = true  
    
}
const initFn = () => {
    allRoles.value = [
        { key: '1', label: '系统管理员' },
        { key: '2', label: '数据管理员' },
        { key: '3', label: '普通用户' },
        { key: '4', label: '访客' },
        { key: '5', label: '审核员' },
        { key: '6', label: '开发人员' },
        { key: '7', label: '测试人员' },
        { key: '8', label: '产品经理' }
    ]
}

// 穿梭框搜索
const filterMethod = (query, item) => {
    return item.label.toLowerCase().includes(query.toLowerCase())
}

// 保存角色分配
const save = () => {
    if (selectedRoles.value.length === 0) {
        ElMessage.error('请选择角色')
        return
    }
    roleModel.value = false
}

// 暴露方法，父组件调用
defineExpose({
    showDialog,
})
</script>
<style lang="less" scoped>
.el-transfer {
    text-align: left;
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>