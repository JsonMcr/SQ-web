<template>
    <div class="sqContainer">
        <el-form :model="formdata" :inline="true" ref="formRef">
            <el-form-item label="名称" prop="name">
                <el-input v-model="formdata.name"/>
            </el-form-item>
            <!-- 按钮 -->
            <el-form-item>
                <el-button type="primary" @click="queryBtn">查询</el-button>
                <el-button @click="resetBtn">重置</el-button>
            </el-form-item>
        </el-form>
        <!-- 表格顶部操作 -->
        <div style="margin-bottom: 5px;">
            <el-button type="primary" @click="addBtn" v-if="canAdd">新建单位</el-button>
        </div>
        <!-- 表格 -->
        <el-table :data="tableData" border style="width: 100%" ref="checkTable" v-loading="tableLoading" @row-dblclick="dbRowClick" :header-cell-style="{background: '#f5f7fa'}">
            <el-table-column type="index" label="序号" width="55" align="center" :index="indexMethod" />
            <el-table-column prop="enterpriseFullName" label="名称" width="200"/>
            <el-table-column prop="address" label="所在地区" min-width="200"/>
            <el-table-column prop="createdDate" label="创建时间" width="180"/>
            <el-table-column label="操作" fixed="right" width="150">
                <template #default="scope">
                    <el-button size="small" @click="viewRow(scope.$index, scope.row)">查看</el-button>
                    <el-button size="small" type="primary" @click="editRow(scope.$index, scope.row)" v-if="canEdit">编辑</el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页组件 -->
        <PageNation :total="total" v-model:currentPage="currentPage" v-model:pageSize="pageSize" @current-change="handlePageChange" @size-change="handleSizeChange" />
        <!-- 弹框组件 -->
        <CEdit ref="ceditRef" @refreshTable="refreshTable" :key="cEditKey"/>
    </div>
</template>
<script setup>
import { PermissionHelper } from "@/utils/permissionHelper.js";
import api from '@/api/ReportSystem/LevelManage/index.js'
import PageNation from '@/components/PageNation.vue'
import CEdit from '@/views/ReportSystem/LevelManage/CEdit.vue'

//初始化查询表单
const formdata = reactive({
    name: '',
})
const total = ref(0) // 总条数
const currentPage = ref(1) // 当前页码
const pageSize = ref(10) // 每页显示条数
const cEditKey = ref(0)// 新增编辑弹框key
const ceditRef = ref(null)//弹框变量
const formRef = ref(null) // 表单引用
// 权限状态
const tokenInfo = ref(null);// Token 信息
const permissionService = ref(null);//权限服务
const hasPermission = ref(false);//是否有权限
const canView = ref(false);
const canAdd = ref(false);
const canEdit = ref(false);
const canDelete = ref(false);

onMounted(async () => {
    await initTableData()
    // 获取完整的权限信息
    try {
        const result = await PermissionHelper.getTokenAndParsePermission();
        if (result.permissionService && result.tokenInfo) {
            permissionService.value = result.permissionService;
            tokenInfo.value = result.tokenInfo;
            // 设置权限状态
            canView.value = result.permissionService.$$visible;
            canAdd.value = result.permissionService.$$add;
            canEdit.value = result.permissionService.$$edit;
            canDelete.value = result.permissionService.$$delete;
            // 检查是否有权限
            hasPermission.value = (result.tokenInfo.permissions || 0) !== 0;
        } else {
            hasPermission.value = false;
        }
    } catch (error) {
        console.error('获取权限失败:', error);
        hasPermission.value = false;
    }
})

// 列表显示
const tableLoading = ref(false)
const tableData = ref([])
const initTableData = async () => {
    tableLoading.value = true
    await api.tableList({
        name:formdata.name,
        pageNum:currentPage.value,
        pageSize:pageSize.value
    }).then((res) => {
        tableData.value = res.data.data.items
        // 设置总条数
        total.value = res.data.data.total
        tableLoading.value = false
    })
}
// 列表查询
let queryBtn = () => {
    currentPage.value = 1// 重置到第一页
    initTableData()//重载表格
}
// 点击重置
const resetBtn = () => {
    formRef.value.resetFields()
}
// 点击新建
const addBtn = () => {
    cEditKey.value = cEditKey.value + 1
    nextTick(() => {
        ceditRef.value.showDialog("add","",false)
    })
}
// 点击编辑
const editRow = (index, row) => {
    cEditKey.value = cEditKey.value + 1
    nextTick(() => {
        ceditRef.value.showDialog("edit",row,false)
    })
}
const dbRowClick = (index, row) => {
    viewRow(index, row)
}
// 点击详情
const viewRow = (index, row) => {
    cEditKey.value = cEditKey.value + 1
     nextTick(() => {
        ceditRef.value.showDialog("view",row)
    })
}
// 重新加载数据
const refreshTable = () => {
    initTableData()
}

// 分页事件处理
const handlePageChange = (page) => {
    currentPage.value = page
    initTableData()
}
const handleSizeChange = (size) => {
    pageSize.value = size
    currentPage.value = 1 // 重置到第一页
    initTableData()
}
// 计算连续序号的方法
const indexMethod = (index) => {
    return (currentPage.value - 1) * pageSize.value + index + 1
}
</script>
<style scoped lang="less">
.el-table {
    flex: 1;
    overflow: auto;
}
</style>