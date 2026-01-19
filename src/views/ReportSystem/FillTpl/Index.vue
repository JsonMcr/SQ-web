<template>
    <div class="sqContainer">
        <el-form ref="formRef" :model="formdata" :inline="true" label-width="97px">
            <!-- 模板名称 -->
            <el-form-item label="模板名称" prop="templateName" style="width: 240px;">
                <el-input v-model="formdata.templateName"  />
            </el-form-item>
            <!-- 填报主体数量 -->
            <el-form-item label="填报主体数量" prop="templatePushRangeCount" style="width: 240px;">
                <el-input v-model="formdata.templatePushRangeCount" />
            </el-form-item>
            <!-- 填报类型 -->
            <el-form-item label="填报类型" prop="templateType" style="width: 240px;">
                <el-select v-model="formdata.templateType" clearable>
                    <el-option label="企业填报" value="202511180003" />
                    <el-option label="乡镇填报" value="202511180004" />
                </el-select>
            </el-form-item> 
            <!-- 表单状态 -->
            <el-form-item label="表单状态" prop="status" style="width: 240px;">
                <el-select v-model="formdata.status" clearable>
                    <el-option label="启用" value=true />
                    <el-option label="停用" value=false />
                </el-select>
            </el-form-item> 
            <!-- 创建人 -->
            <el-form-item label="创建人" prop="CreatedBy" style="width: 240px;">
                <el-select v-model="formdata.CreatedBy" clearable filterable >
                    <el-option v-for="option in personArr" :key="option.UserId" :label="option.Name":value="option.UserId" />
                </el-select>
            </el-form-item> 
            <!-- 推送时间 -->
            <el-form-item label="推送时间" prop="templatePushTime" style="width: 240px;">
                <el-date-picker v-model="formdata.templatePushTime" type="date" value-format="YYYY-MM-DD" />
            </el-form-item> 
            <!-- 按钮 -->
            <el-form-item>
                <el-button type="primary" @click="queryBtn">查询</el-button>
                <el-button @click="resetBtn">重置</el-button>
            </el-form-item>
        </el-form>
        <!-- 表格顶部操作 -->
        <div style="margin-bottom: 5px;">
            <el-button type="primary" @click="xzTplBtn" v-if="canAdd">乡镇模板填报新建</el-button>
            <el-button type="primary" @click="qyTplBtn" v-if="canAdd">企业模板填报新建</el-button>
        </div>
        <!-- 表格 -->
        <el-table :data="tableData" border style="width: 100%" ref="checkTable" v-loading="tableLoading" @row-dblclick="dbRowClick" :header-cell-style="{background: '#f5f7fa'}">
            <el-table-column type="index" label="序号" width="55" align="center" :index="indexMethod" />
            <el-table-column prop="templateNo" label="填报模板编号" width="200" />
            <el-table-column prop="templateName" label="模板名称" min-width="180" />
            <el-table-column prop="templatePushRangeCount" label="填报主体数量" width="120" align="center" />
            <el-table-column prop="templateFrequencyName" label="频率" width="100" />
            <el-table-column prop="templateTypeName" label="填报类型" width="100" />
            <el-table-column prop="status" label="模板状态" width="100" align="center">
                <template #default="scope">
                    <div v-if="canEdit">
                        <el-tag :type='scope.row.status == true ? "success" : "danger"' @click='changeStatus(scope.row)' style="cursor: pointer;">
                            {{scope.row.status == true ? "启用" : "停用"}}
                        </el-tag>
                    </div>
                    <div v-else>
                        <el-tag :type='scope.row.status == true ? "success" : "danger"'>
                            {{scope.row.status == true ? "启用" : "停用"}}
                        </el-tag>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="createdByName" label="创建人" width="150" />
            <el-table-column prop="createdTime" label="创建时间" width="180" :formatter="(row, column, cellValue, index)=>{
                return dayjs(cellValue).format('YYYY-MM-DD HH:mm:ss')
            }"/>
            <el-table-column prop="templatePushTime" label="推送时间" width="180" :formatter="(row, column, cellValue, index)=>{
                return dayjs(cellValue).format('YYYY-MM-DD HH:mm:ss')
            }"/>
            <el-table-column label="操作" width="150" fixed="right">
                <template #default="scope">
                    <el-button size="small" @click="radioRow(scope.$index, scope.row)">查看</el-button>
                    <el-button size="small" type="primary" @click="editRow(scope.$index, scope.row)" v-if="canEdit">编辑</el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页组件 -->
        <PageNation :total="total" v-model:currentPage="currentPage" v-model:pageSize="pageSize" @current-change="handlePageChange" @size-change="handleSizeChange" />
        <!-- 详情弹框 -->
        <CEdit ref="CEditRef" :key="CEditKey" @refreshTable="refreshTable"/>
    </div>
</template>
<script setup>
import { PermissionHelper } from "@/utils/permissionHelper.js";
import {dayjs} from 'element-plus';
import api from '@/api/ReportSystem/FillTpl/index.js'
import apiCom from '@/api/Common/index.js'
import PageNation from '@/components/PageNation.vue'
import CEdit from '@/views/ReportSystem/FillTpl/CEdit.vue'

const formdata = reactive({
    templateName: '',
    templatePushRangeCount: '',
    templateType: '',
    status: '',
    CreatedBy: '',
    templatePushTime: ''
}) 

const total = ref(0) // 总条数
const currentPage = ref(1) // 当前页码
const pageSize = ref(10) // 每页显示条数
const formRef = ref(null) // 表单实例
const CEditKey = ref(0) // 详情弹框key
const CEditRef = ref(null) // 详情弹框实例
const personArr = ref([]) //负责人下拉列表
// 权限状态
const tokenInfo = ref(null);// Token 信息
const permissionService = ref(null);//权限服务
const hasPermission = ref(false);//是否有权限
const canView = ref(false);
const canAdd = ref(false);
const canEdit = ref(false);
const canDelete = ref(false);

onMounted(async() => {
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
    initTableData();
    // 获取负责人下拉列表
    await apiCom.getUserList().then((res) => {
        personArr.value = res.data.value||[]
    })
})
// 列表显示
const tableLoading = ref(false)
const tableData = ref([])
const initTableData = async () => {
    tableLoading.value = true
    await api.tableList(`templateName=${formdata.templateName||''}&templatePushRangeCount=${formdata.templatePushRangeCount||''}&templateType=${formdata.templateType||''}&status=${formdata.status||''}&CreatedBy=${formdata.CreatedBy||''}&templatePushTime=${formdata.templatePushTime||''}&pageIndex=${currentPage.value}&pageSize=${pageSize.value}`).then((res) => {
        tableData.value = res.data.list||[]
        // 设置总条数
        total.value = res.data.totalCount || 0
        tableLoading.value = false
    })
}
const xzTplBtn = () => {
    CEditKey.value += 1
    nextTick(() => {
        CEditRef.value.showDialog("add","","xz")
    }) 
}
const qyTplBtn = () => {
    CEditKey.value += 1
    nextTick(() => {
        CEditRef.value.showDialog("add","","qy")
    }) 
}
// 编辑
const editRow = (index, row) => {
    let param = row.templateType=="202511180003"?"qy":"xz"
    CEditKey.value += 1
    nextTick(() => {
        CEditRef.value.showDialog("edit",row,param)
    })  
}
const dbRowClick=(row)=>{
    radioRow("", row)
}
// 查看
const radioRow = (index, row) => {
    let param = row.templateType=="202511180003"?"qy":"xz"
    CEditKey.value += 1
    nextTick(() => {
        CEditRef.value.showDialog("radio",row,param)
    }) 
}
// 行内状态切换
const changeStatus = (row) => {
    api.setStatus({status:!row.status,templateNo:row.templateNo}).then(() => {
        handleSizeChange(pageSize.value)
    })
}
// 重载表格
const refreshTable = () => {
    initTableData()// 重新加载数据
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