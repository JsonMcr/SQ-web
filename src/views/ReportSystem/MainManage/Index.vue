<template>
    <div class="sqContainer">
        <el-form ref="formRef" :model="formdata" :inline="true" label-width="75px">
            <!-- 主体名称 -->
            <el-form-item label="主体名称" prop="enterpriseName" style="width: 215px;">
                <el-input v-model="formdata.enterpriseName"  />
            </el-form-item>
            <!-- 用户类型 -->
            <el-form-item label="主体类型" prop="EnterpriseType" style="width: 215px;">
                <el-select v-model="formdata.EnterpriseType" clearable>
                    <el-option label="乡镇填报" value="202511180004" />
                    <el-option label="企业填报" value="202511180003" />
                </el-select>
            </el-form-item>
            <!-- 创建人 -->
            <el-form-item label="创建人" prop="CreatedBy" style="width: 215px;">
                <el-select v-model="formdata.CreatedBy" clearable filterable :filter-method="filterPerson">
                    <el-option v-for="option in filteredPersonArr" :key="option.UserId" :label="option.Name" :value="option.UserId" />
                </el-select>
            </el-form-item>
            <!-- 创建时间 -->
            <el-form-item label="创建时间" prop="createdTime" style="width: 215px;">
                <el-date-picker v-model="formdata.createdTime" type="date" value-format="YYYY-MM-DD" />
            </el-form-item>
            <!-- 按钮 -->
            <el-form-item>
                <el-button type="primary" @click="queryBtn">查询</el-button>
                <el-button @click="resetBtn">重置</el-button>
            </el-form-item>
        </el-form>
        <!-- 表格顶部操作 -->
        <div style="margin-bottom: 5px;">
            <el-button type="primary" @click="addBtn" v-if="canAdd">新建主体</el-button>
        </div>
        <!-- 表格 -->
        <el-table :data="tableData" border style="width: 100%" ref="checkTable" v-loading="tableLoading" @row-dblclick="dbRowClick" :header-cell-style="{background: '#f5f7fa'}">
            <el-table-column type="index" label="序号" width="55" align="center" :index="indexMethod" />
            <el-table-column prop="enterpriseName" label="主体名称" min-width="100" />
            <el-table-column prop="enterpriseTypeName" label="主体类型" min-width="180" />
            <el-table-column prop="addressName" label="地址" min-width="180" />
            <el-table-column prop="createdByName" label="创建人" min-width="180" />
            <el-table-column prop="createdTime" label="创建时间" min-width="180" :formatter="(row, column, cellValue) => {
                return dayjs(cellValue).format('YYYY-MM-DD HH:mm:ss')
            }" />
            <el-table-column label="操作" width="150" fixed="right">
                <template #default="scope">
                    <el-button size="small" @click="descRow(scope.$index, scope.row)">查看</el-button>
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
import {dayjs} from 'element-plus';
import api from '@/api/ReportSystem/MainManage/mainManage.js'
import CEdit from '@/views/ReportSystem/MainManage/CEdit.vue'
//初始化查询表单
const formdata = reactive({
    enterpriseName: '',
    EnterpriseType: '',
    CreatedBy: '',
    createdTime: ''
})
const total = ref(0) // 总条数
const currentPage = ref(1) // 当前页码
const pageSize = ref(10) // 每页显示条数
const cEditKey = ref(0)// 新增编辑弹框key
const ceditRef = ref(null)//弹框变量
const personArr = ref([]) //负责人下拉列表
const filteredPersonArr = ref([]) //过滤后的负责人下拉列表
const formRef = ref(null) // 表单实例
// 权限状态
const tokenInfo = ref(null);// Token 信息
const permissionService = ref(null);//权限服务
const hasPermission = ref(false);//是否有权限
const canView = ref(false);
const canAdd = ref(false);
const canEdit = ref(false);
const canDelete = ref(false);
onMounted(async () => {
    initTableData();
    // 负责人和创建人下拉列表
    api.getPerson().then((res) => {
        personArr.value = res.value || []
        filteredPersonArr.value = res.value || [] // 初始化过滤列表
    })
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
    await api.tableList(`enterpriseName=${formdata.enterpriseName||''}&EnterpriseType=${formdata.EnterpriseType||''}&CreatedBy=${formdata.CreatedBy||''}&createdTime=${formdata.createdTime||''}&PageIndex=${currentPage.value}&PageSize=${pageSize.value}`).then((res) => {
        tableData.value = res.data.list
        // 设置总条数
        total.value = res.data.totalCount || 0
        tableLoading.value = false
    })
}

// 自定义搜索方法
const filterPerson = (query) => {
    if (query) {
        // 根据输入的内容过滤人员列表
        filteredPersonArr.value = personArr.value.filter(person => {
            // 支持姓名搜索，可以根据需要扩展搜索字段
            return person.Name.toLowerCase().includes(query.toLowerCase()) ||
                   person.UserId.toString().includes(query)
        })
    } else {
        // 如果搜索框为空，显示全部数据
        filteredPersonArr.value = personArr.value
    }
}

// 点击添加按钮
const addBtn = () => {
    cEditKey.value += 1
    nextTick(() => {
        ceditRef.value.showDialog("add")
    })
}
// 行内编辑
const editRow = (index, row) => {
    cEditKey.value += 1
    nextTick(() => {
        ceditRef.value.showDialog("edit",row)
    })
}
const dbRowClick = (row) => {
    descRow("", row)
}
// 行内详情
const descRow = (index, row) => {
    cEditKey.value += 1
     nextTick(() => {
        ceditRef.value.showDialog("desc",row)
    })
}
// 点击重置
const resetBtn = () => {
    // 重置表单验证状态
    formRef.value.resetFields()
}
const queryBtn = () => {
    currentPage.value = 1// 重置到第一页
    initTableData()//重载表格
}
// 重载表格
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