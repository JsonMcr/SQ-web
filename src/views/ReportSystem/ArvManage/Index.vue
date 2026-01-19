<template>
    <div style="display: flex;margin: 15px;box-sizing: border-box;height: calc(100vh - 30px);">
        <div style="width: 150px; height: 100%; overflow: auto;">
            <el-table :data="adminData" border @row-click="handleRowClick" style="width: 100%;" :header-cell-style="{background: '#f5f7fa'}" :row-class-name="tableRowClassName" class="admin-table">
                <el-table-column prop="EnterpriseName" label="行政区划" width="150" />
            </el-table>
        </div>
        <div style="flex: 1; height: 100%; overflow: hidden;margin-left: 15px; display: flex; flex-direction: column;">
            <div style="margin-bottom: 5px; flex-shrink: 0;">
                <el-button type="primary" @click="addBtn" v-if="canAdd">新建上报审批流</el-button>
            </div>
            <div style="flex: 1; overflow: hidden;">
                <el-table :data="tableData" border style="width: 100%; height: 100%;" ref="checkTable" @row-dblclick="dbRowClick" v-loading="tableLoading" :header-cell-style="{background: '#f5f7fa'}">
                    <el-table-column type="index" label="序号" width="55" align="center" :index="indexMethod" />
                    <el-table-column prop="townName" label="行政区" width="150" />
                    <el-table-column label="乡镇审批人" min-width="150" :formatter="(row)=>{
                        if (row.townList && Array.isArray(row.townList)) {
                            return row.townList.map(item => {
                                return item.userName
                            }).join(', ')
                        }
                        return '无数据'
                    }"/>
                    <el-table-column label="乡镇审批人数" width="110" align="center" :formatter="(row)=>{
                        if (row.townList && Array.isArray(row.townList)) {
                            return row.townList.length
                        }
                    }"/>
                    <el-table-column label="县级审批人" min-width="150" :formatter="(row)=>{
                        if (row.countyList && Array.isArray(row.countyList)) {
                            return row.countyList.map(item => {
                                return item.userName
                            }).join(',')
                        }
                        return '无数据'
                    }"/>
                    <el-table-column label="县级审批人数" width="110" align="center" :formatter="(row)=>{
                        if (row.countyList && Array.isArray(row.countyList)) {
                            return row.countyList.length
                        }
                    }"/>
                    <el-table-column label="操作" width="200" fixed="right">
                        <template #default="scope">
                            <el-button size="small" @click="viewRow(scope.$index, scope.row)">查看</el-button>
                            <el-button size="small" type="primary" @click="editRow(scope.$index, scope.row)" v-if="canEdit">编辑</el-button>
                            <el-button size="small" type="danger" @click="delRow(scope.$index, scope.row)" v-if="canDelete">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </div>
        <!-- 弹框组件 -->
        <CEdit ref="ceditRef" @refreshTable="refreshTable" :key="cEditKey"/>
    </div>
</template>
<script setup>
import { ElMessageBox } from 'element-plus'
import { PermissionHelper } from "@/utils/permissionHelper.js";
import api from '@/api/ReportSystem/ArvManage/arvManage.js'
import apiCom from '@/api/Common/index.js'
import CEdit from '@/views/ReportSystem/ArvManage/CEdit.vue'

const adminData = ref([])// 行政区划列表
const selectedRowId = ref('')// 选中的行ID
const cEditKey = ref(0)// 新增编辑弹框key
const ceditRef = ref(null) // 弹框实例
const areaidRef = ref("") // 行政区划id
// 权限状态
const tokenInfo = ref(null);// Token 信息
const permissionService = ref(null);//权限服务
const hasPermission = ref(false);//是否有权限
const canView = ref(false);
const canAdd = ref(false);
const canEdit = ref(false);
const canDelete = ref(false);

onMounted(async() => {
    initTableData("")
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
// 行政区划列表
apiCom.getUnitParent({orderby:"CreatedDate desc"}).then((res)=>{
    adminData.value = res.data.value.filter(item => item.EnterpriseName !== "企业" && item.EnterpriseName !== "农牧局" && item.EnterpriseName !== "农牧局（新）");
    adminData.value.unshift({ EnterpriseName: '全部', EnterpriseId: '', Pid: '' })
})
// 列表显示
const tableLoading = ref(false)
const tableData = ref([])
const initTableData = async (id) => {
    tableLoading.value = true
    await api.tableList(id).then((res) => {
        tableLoading.value = false
        tableData.value = res
    })
}
// 计算连续序号的方法
const indexMethod = (index) => {
    return index + 1
}

// 处理表格行点击事件
const handleRowClick = (row) => {
    selectedRowId.value = row.EnterpriseId
    areaidRef.value = row.EnterpriseId
    initTableData(row.EnterpriseId)
}

// 设置选中行的样式
const tableRowClassName = ({ row }) => {
    if (row.EnterpriseId === selectedRowId.value) {
        return 'selected-row'
    }
    return ''
}
// 新建
const addBtn = () => {
    cEditKey.value += 1
    nextTick(() => {
        ceditRef.value.showDialog("add", null, areaidRef.value)
    })
}
// 编辑行
const editRow = (index, row) => {
    cEditKey.value += 1
    nextTick(() => {
        ceditRef.value.showDialog("edit", row,areaidRef.value)
    })
}
// 双击表格行
const dbRowClick = (row) => {
    viewRow("",row)
}
// 查看行
const viewRow = (index, row) => {
    cEditKey.value += 1
    nextTick(() => {
        ceditRef.value.showDialog("view", row,areaidRef.value)
    })
}
// 删除行
const delRow = (index, row) => {
    ElMessageBox.confirm('确认删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
        api.delList(row.townId).then(res => {
            initTableData(areaidRef.value)
        })
    })
}
// 重载表格
const refreshTable = (areaid) => {
    initTableData(areaid)// 重新加载数据
}
</script>
<style scoped lang="less">
.el-table {
    flex: 1;
    height: 100%;
}

.admin-table :deep(.el-table__body tr) {
    cursor: pointer;
}

.admin-table :deep(.selected-row) {
    background-color: #ecf5ff !important;
}

.admin-table :deep(.selected-row:hover > td) {
    background-color: #ecf5ff !important;
}
</style>
