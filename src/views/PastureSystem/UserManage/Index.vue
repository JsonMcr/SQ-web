<template>
    <div class="sqContainer">
        <el-form ref="formRef" :model="formdata" :inline="true" label-width="70px">
            <!-- 用户账号 -->
            <el-form-item label="用户账号" prop="LoginName" style="width: 210px;">
                <el-input v-model="formdata.LoginName" />
            </el-form-item>
            <!-- 用户名称 -->
            <el-form-item label="用户名称" prop="Name" style="width: 210px;">
                <el-input v-model="formdata.Name" />
            </el-form-item>
            <!-- 状态 -->
            <!-- <el-form-item label="状态" prop="status" class="w_200">
                <el-select v-model="formdata.status" style="width: 200px;" clearable>
                    <el-option label="已停用" value="0" />
                    <el-option label="使用中" value="1" />
                </el-select>
            </el-form-item> -->
            <!-- 创建时间 -->
            <el-form-item label="创建时间" prop="CreatedTime" style="width: 210px;">
                <el-date-picker v-model="formdata.CreatedTime" type="date" value-format="YYYY-MM-DD" />
            </el-form-item>
            <!-- 按钮 -->
            <el-form-item>
                <el-button type="primary" @click="queryBtn">查询</el-button>
                <el-button @click="resetBtn">重置</el-button>
            </el-form-item>
            <!-- 表格顶部操作 -->
            <div style="margin-bottom: 5px;display:flex;justify-content:space-between">
                <div>
                    <el-button type="primary" @click="addBtn" v-if="canAdd">新建用户</el-button>
                </div>
            </div>
        </el-form>
        <!-- 表格 -->
        <el-table :data="tableData" border style="width: 100%" ref="checkTable" v-loading="tableLoading" :header-cell-style="{background: '#f5f7fa'}">
            <el-table-column type="index" label="序号" width="55" align="center" :index="indexMethod" />
            <el-table-column prop="LoginName" label="用户账号" min-width="180"/>
            <el-table-column prop="Name" label="用户名称" min-width="180"/>
            <el-table-column prop="MobilePhone" label="手机号码" min-width="180"/>
            <!-- <el-table-column prop="item" label="状态" width="90">
                <template #default="scope">
                    <el-tag :type='scope.row.item == 1 ? "success" : "danger"' @click='changeStatus(scope.row)' style="cursor: pointer;">
                        {{scope.row.item == 1 ? "使用中" : "已停用"}}
                    </el-tag>
                </template>
            </el-table-column> -->
            <el-table-column prop="CreatedTime" label="创建时间" min-width="100" :formatter="(row, column, cellValue, index)=>{
                return dayjs(cellValue).format('YYYY-MM-DD HH:mm:ss')
            }"/>
            <el-table-column label="操作" fixed="right" align="center" width="150">
                <template #default="scope">
                    <el-button size="small" type="primary" @click="editRow(scope.$index, scope.row)" v-if="canEdit">编辑</el-button>
                    <el-button size="small" @click="descRow(scope.$index, scope.row)">详情</el-button>
                    <!-- <el-button size="small" type="info" @click="roleRow(scope.$index, scope.row)">分配角色</el-button> -->
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页组件 -->
        <PageNation :total="total" v-model:currentPage="currentPage" v-model:pageSize="pageSize" @current-change="handlePageChange" @size-change="handleSizeChange" />
        <!-- 弹框组件 -->
        <CEdit ref="ceditRef" @refreshTable="refreshTable" :key="cEditKey"/>
        <RoleAsign ref="roleAsignRef" />
    </div>
</template>

<script setup>
import { PermissionHelper } from "@/utils/permissionHelper.js";
import {dayjs} from 'element-plus';
import api from '@/api/PastureSystem/UserManage/userManage.js'
import PageNation from '@/components/PageNation.vue'
import CEdit from '@/views/PastureSystem/UserManage/CEdit.vue'
import RoleAsign from '@/views/PastureSystem/UserManage/RoleAsign.vue'
//初始化查询表单
const formdata = reactive({
    LoginName: '',
    Name: '',
    CreatedTime: ''
})
const total = ref(0) // 总条数
const currentPage = ref(1) // 当前页码
const pageSize = ref(10) // 每页显示条数
const formRef = ref(null)// 表单引用
const ceditRef = ref(null)//弹框变量
const roleAsignRef = ref(null)//角色分配弹框变量
const cEditKey = ref(0)// 新增编辑弹框key
// 权限状态
const tokenInfo = ref(null);// Token 信息
const permissionService = ref(null);//权限服务
const hasPermission = ref(false);//是否有权限
const canView = ref(false);
const canAdd = ref(false);
const canEdit = ref(false);
const canDelete = ref(false);

onMounted(async () => {
    initTableData()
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
    await api.tableList(`UserTypeId=null&LoginName=${formdata.LoginName}&Name=${formdata.Name}&CreatedTime=${formdata.CreatedTime}&$top=${pageSize.value}&$skip=${pageSize.value * (currentPage.value - 1)}&$count=true&$orderby=CreatedTime desc`).then((res) => {
        tableData.value = res.value
        // 设置总条数
        total.value = res['@odata.count'] || 0
        tableLoading.value = false
    })
}
// 点击查询
const queryBtn = () => {
    currentPage.value = 1// 重置到第一页
    initTableData()//重载表格
}
// 点击新建用户
const addBtn = () => {
    cEditKey.value = cEditKey.value + 1// 新增编辑弹框key++
    nextTick(() => {
        ceditRef.value.showDialog("add")
    })
}
// 点击重置
const resetBtn = () => {
    formRef.value.resetFields()
}
// 行内编辑
const editRow = (index, row) => {
    cEditKey.value = cEditKey.value + 1// 新增编辑弹框key++
    nextTick(() => {
        ceditRef.value.showDialog("edit",row)
    })
}
// 行内详情
const descRow = (index, row) => {
    cEditKey.value = cEditKey.value + 1
     nextTick(() => {
        ceditRef.value.showDialog("desc",row)
    })
}

// 行内角色分配
const roleRow = (index, row) => {
    roleAsignRef.value.showDialog(row)
}
// 行内状态切换
// const changeStatus = (row) => {
//     row.item = row.item == 1 ? 0 : 1
// }

// 刷新列表数据-子组件提交表单调用
const refreshTable = () => {
    initTableData()// 重新加载数据
}

// 计算连续序号的方法
const indexMethod = (index) => {
    return (currentPage.value - 1) * pageSize.value + index + 1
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
</script>

<style scoped lang="less">
.el-table {
    flex: 1;
    overflow: auto;
}
</style>
