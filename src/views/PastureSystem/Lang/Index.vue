<template>
    <div class="sqContainer">
        <el-form ref="formRef" :model="formdata" :inline="true" label-width="85px">
            <!-- 地块名称 -->
            <el-form-item label="地块名称" prop="plotName" style="width: 220px;">
                <el-input v-model="formdata.plotName"/>
            </el-form-item>
            <!-- 地块面积 -->
            <el-form-item label="地块面积" prop="plotArea" style="width: 220px;">
                <el-input v-model="formdata.plotArea" />
            </el-form-item>
            <!-- 设备状态 -->
            <el-form-item label="设备状态" prop="deviceStatus" style="width: 220px;">
                <el-select v-model="formdata.deviceStatus" clearable>
                    <el-option label="在线" value="online" />
                    <el-option label="离线" value="offline" />
                    <el-option label="设备不存在" value="notExist" />
                </el-select>
            </el-form-item>
            <!-- 地块负责人 -->
            <el-form-item label="地块负责人" prop="personId" style="width: 220px;">
                <el-select v-model="formdata.personId" clearable filterable>
                    <el-option v-for="option in personArr" :key="option.UserId" :label="option.Name" :value="option.UserId" />
                </el-select>
            </el-form-item>
            <!-- 种植品种 -->
            <el-form-item label="种植品种" prop="cropNameAndVarietyName" style="width: 220px;">
                <el-input v-model="formdata.cropNameAndVarietyName" />
            </el-form-item>
            <!-- 状态 -->
            <el-form-item label="状态" prop="status" style="width: 220px;">
                <el-select v-model="formdata.status" clearable>
                    <el-option label="启用" value=true />
                    <el-option label="停用" value=false />
                </el-select>
            </el-form-item>
            <!-- 创建时间 -->
            <el-form-item label="创建时间" prop="createdTime" style="width: 220px;">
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
            <el-button type="primary" @click="addBtn" v-if="canAdd">新建地块</el-button>
        </div>
        <el-table :data="tableData" border style="width: 100%" ref="checkTable" v-loading="tableLoading" :header-cell-style="{background: '#f5f7fa'}" @row-dblclick="dbRowClick">
            <el-table-column type="index" label="序号" width="55" align="center" :index="indexMethod" />
            <el-table-column prop="plotNo" label="地块编号" min-width="180" />
            <el-table-column prop="plotName" label="地块名称" min-width="180" />
            <el-table-column prop="plotArea" label="基地面积（亩）" width="130" align="center" />
            <el-table-column prop="deviceStatus" label="设备状态" width="120" align="center" />
            <el-table-column prop="personId" label="地块负责人" width="100" align="center" />
            <el-table-column prop="name" label="农技师" width="100" align="center" />
            <el-table-column prop="cropNameAndVarietyName" label="种植品种" width="100" align="center" />
            <el-table-column prop="soilType" label="土壤类型" width="100" align="center" />
            <el-table-column prop="status" label="状态" width="100" align="center">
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
            <el-table-column prop="createdTime" label="创建时间" width="180" :formatter="(row, column, cellValue, index)=>{
                return dayjs(cellValue).format('YYYY-MM-DD HH:mm:ss')
            }"/>
            <el-table-column label="操作" width="150" fixed="right">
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
    import {dayjs} from 'element-plus';
    import PageNation from '@/components/PageNation.vue'
    import api from '@/api/PastureSystem/Lang/index.js'
    import apiCom from '@/api/Common/index.js'
    import CEdit from '@/views/PastureSystem/Lang/CEdit.vue'

    //初始化查询表单
    const formdata = reactive({
        plotName: '',
        plotArea: '',
        deviceStatus: '',
        personId: '',
        cropNameAndVarietyName: '',
        status: '',
        createdTime: ''
    })
    // 权限状态
    const tokenInfo = ref(null);// Token 信息
    const permissionService = ref(null);//权限服务
    const hasPermission = ref(false);//是否有权限
    const canView = ref(false);
    const canAdd = ref(false);
    const canEdit = ref(false);
    const canDelete = ref(false);
    // 分页参数
    const total = ref(0) // 总条数
    const currentPage = ref(1) // 当前页码
    const pageSize = ref(10) // 每页显示条数
    const formRef = ref(null) // 表单实例
    // 页面变量
    const ceditRef = ref(null) // 弹框实例
    const cEditKey = ref(0)// 新增编辑弹框key
    const personArr = ref([])// 负责人下拉数据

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
        // 负责人下拉数据
        apiCom.getUserPlant().then((res) => {
            personArr.value = res.value || []
        })
    })

    // 列表显示
    const tableLoading = ref(false)
    const tableData = ref([])
    const initTableData = async () => {
        tableLoading.value = true
        await api.getTable(Object.assign({},formdata,{
            $top: pageSize.value,
            $skip: pageSize.value * (currentPage.value - 1),
            $count: true,
            $orderby: 'CreatedTime desc'
        })).then((res) => {
            tableData.value = res.data.value
            // 设置总条数
            total.value = res['@odata.count'] || 0
            tableLoading.value = false
        })
    }
    // 行内状态切换
    const changeStatus = (row) => {
        api.setStatus({status:!row.status,farmNo:row.farmNo}).then((res) => {
            if(res.code==0){
                handleSizeChange(pageSize.value)
                return false
            }
            ElMessage.error(res.message || res.toString())
        })
    }
    // 重载表格
    const refreshTable = () => {
        initTableData()// 重新加载数据
    }
    // 新建按钮
    const addBtn = () => {
        cEditKey.value += 1
        nextTick(() => {
            ceditRef.value.showDialog("add")
        })
    }
    // 编辑按钮
    const editRow = (index, row) => {
        cEditKey.value += 1
        nextTick(() => {
            ceditRef.value.showDialog("edit", row)
        })
    }
    // 查看按钮
    const viewRow = (index, row) => {
        cEditKey.value += 1
        nextTick(() => {
            ceditRef.value.showDialog("view", row)
        })
    }
    // 双击表格行
    const dbRowClick = (row) => {
        viewRow("",row)
    }
    // 点击重置
    const resetBtn = () => {
        formRef.value.resetFields()
    }
    // 点击查询
    const queryBtn = () => {
        currentPage.value = 1// 重置到第一页
        initTableData()//重载表格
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