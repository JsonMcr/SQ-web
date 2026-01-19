<template>
    <div class="sqContainer">
        <el-form ref="formRef" :model="formdata" :inline="true" label-width="97px">
            <!-- 上报表单编号 -->
            <el-form-item label="上报表单编号" prop="formNo" style="width: 240px;">
                <el-input v-model="formdata.formNo" />
            </el-form-item>
            <!-- 填报标题 -->
            <el-form-item label="填报标题" prop="templateName" style="width: 240px;">
                <el-input v-model="formdata.templateName" />
            </el-form-item>
            <!-- 上报用户名称 -->
            <el-form-item label="上报用户名称" prop="createdBy" style="width: 240px;">
                <el-select v-model="formdata.createdBy" clearable filterable>
                        <el-option v-for="option in userArr" :key="option.UserId" :label="option.Name" :value="option.UserId" />
                    </el-select>
            </el-form-item>
            <!-- 归属主体 -->
            <el-form-item label="归属主体" prop="enterpriseId" style="width: 240px;">
                <el-select v-model="formdata.enterpriseId" clearable filterable>
                    <el-option v-for="option in mianArr" :key="option.EnterpriseId" :label="option.EnterpriseName" :value="option.EnterpriseId" />
                </el-select>
            </el-form-item>
            <!-- 用户类型 -->
            <el-form-item label="用户类型" prop="templateType" style="width: 240px;">
                <el-select v-model="formdata.templateType" clearable>
                    <el-option label="企业填报" value="202511180003" />
                    <el-option label="乡镇填报" value="202511180004" />
                </el-select>
            </el-form-item>
            <!-- 审核状态 -->
            <el-form-item label="审核状态" prop="status" style="width: 240px;">
                <el-select v-model="formdata.status" clearable>
                    <el-option label="未发布" value="22" />
                    <el-option label="已发布" value="23" />
                </el-select>
            </el-form-item>
            <!-- 填报截至时间 -->
            <el-form-item label="填报截至时间" prop="templateDeadlineTime" style="width: 240px;">
                <el-date-picker v-model="formdata.templateDeadlineTime" type="date" value-format="YYYY-MM-DD" />
            </el-form-item>
            <!-- 按钮 -->
            <el-form-item>
                <el-button type="primary" @click="queryBtn">查询</el-button>
                <el-button @click="resetBtn">重置</el-button>
            </el-form-item>
        </el-form>
        <!-- 表格 -->
        <el-table :data="tableData" border style="width: 100%" ref="checkTable" v-loading="tableLoading" @row-dblclick="dbRowClick" :header-cell-style="{background: '#f5f7fa'}">
            <el-table-column type="index" label="序号" width="55" align="center" :index="indexMethod" />
            <el-table-column prop="formNo" label="上报表单编号" min-width="180" />
            <el-table-column prop="templateName" label="填报标题" min-width="180" />
            <el-table-column prop="createdByName" label="上报用户名称" width="180" />
            <el-table-column prop="enterpriseName" label="归属主体" width="180" />
            <el-table-column prop="templateTypeName" label="用户类型" width="100" align="center" />
            <el-table-column prop="statusName" label="审核状态" width="100" align="center" />
            <el-table-column prop="templateDeadlineTime" label="填报截至时间" width="180" :formatter="(row, column, cellValue, index)=>{
                return dayjs(cellValue).format('YYYY-MM-DD HH:mm:ss')
            }"/>
            <el-table-column label="操作" width="200" fixed="right">
                <template #default="scope">
                    <el-button size="small" @click="descRow(scope.$index, scope.row)">查看</el-button>
                    <el-button size="small" type="primary" @click="editRow(scope.$index, scope.row)" v-if="canEdit && scope.row.status == '22'">编辑</el-button>
                    <el-button size="small" type="success" @click="publicRow(scope.$index, scope.row)" v-if="canEdit && scope.row.status == '22'">发布</el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页组件 -->
        <PageNation :total="total" v-model:currentPage="currentPage" v-model:pageSize="pageSize" @current-change="handlePageChange" @size-change="handleSizeChange" />
        <!-- 弹框组件 -->
        <CEdit ref="ceditRef" @refreshTable="refreshTable" :key="cEditKey" />
    </div>
</template>
<script setup>
import { PermissionHelper } from "@/utils/permissionHelper.js";
import {dayjs} from 'element-plus';
import api from '@/api/ReportSystem/DataCheck/dataCheck.js'
import CEdit from '@/views/ReportSystem/DataCheck/CEdit.vue'
import PageNation from '@/components/PageNation.vue'
import { ElMessage, ElMessageBox } from 'element-plus'

//初始化查询表单
const formdata = reactive({
    formNo: '',
    templateName: '',
    createdBy: '',
    enterpriseId: '', 
    templateType: '',
    status: '',
    templateDeadlineTime: ''
})
const total = ref(0) // 总条数
const currentPage = ref(1) // 当前页码
const pageSize = ref(10) // 每页显示条数
const formRef = ref(null) // 表单实例
const cEditKey = ref(0)// 新增编辑弹框key
const ceditRef = ref(null)//弹框变量
const userArr = ref([]) //上报用户下拉列表
const mianArr = ref([]) //归属主体下拉列表
// 权限状态
const tokenInfo = ref(null);// Token 信息
const permissionService = ref(null);//权限服务
const hasPermission = ref(false);//是否有权限
const canView = ref(false);
const canAdd = ref(false);
const canEdit = ref(false);
const canDelete = ref(false);

onMounted(async() => {
    initTableData();
    // 获取上报用户下拉列表
    api.getUserSlc().then((res) => {
        userArr.value = res.value || []
    })
    // 获取归属主体下拉列表
    api.mainList().then((res) => {
        mianArr.value = res.value || []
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
    await api.tableList(`formNo=${formdata.formNo||''}&templateName=${formdata.templateName||''}&createdBy=${formdata.createdBy||''}&enterpriseId=${formdata.enterpriseId||''}&templateType=${formdata.templateType||''}&status=${formdata.status||''}&templateDeadlineTime=${formdata.templateDeadlineTime||''}&PageIndex=${currentPage.value}&PageSize=${pageSize.value}`).then((res) => {
        tableData.value = res.data.list
        // 设置总条数
        total.value = res.data.totalCount || 0
        tableLoading.value = false
    })
}
// 行内编辑
const editRow = (index, row) => {
    cEditKey.value += 1
    nextTick(() => {
        ceditRef.value.showDialog("edit", row)
    })
}
const dbRowClick=(row)=>{
    descRow("", row)
}
// 详情
const descRow = (index, row) => {
    cEditKey.value += 1
    nextTick(() => {
        ceditRef.value.showDialog("desc", row)
    })
}
// 发布
const publicRow = (index, row) => {
    ElMessageBox.confirm('对外发布表单数据，可能在大屏展示，确定发布吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    }).then(() => {
        api.publicApi({formNo: row.formNo}).then((res) => {
            ElMessage.success("发布成功")
        }).catch((err) => {
            ElMessage.error(err.message || err.toString())
        })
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
