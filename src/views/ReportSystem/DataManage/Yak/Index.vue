<!-- 牦牛产业-3 -->
<template>
    <div class="sqContainer">
        <el-form :model="formdata" :inline="true" ref="formRef">
            <el-cascader v-model="formdata.category" :props="{lazy: true,lazyLoad: loadAddrData}" @change="handleCategory" style="width: 350px;" />
            <br><br>
            <!-- 年份 -->
            <el-form-item label="年份" prop="statisticalYear" style="width: 240px;">
                <el-date-picker v-model="formdata.statisticalYear" type="year" format="YYYY" value-format="YYYY" />
            </el-form-item>
            <!-- 填报人 -->
            <el-form-item label="填报人" prop="createdId" style="width: 240px;">
                <el-select v-model="formdata.createdId" clearable filterable>
                    <el-option v-for="option in personArr" :key="option.UserId" :label="option.Name" :value="option.UserId" />
                </el-select>
            </el-form-item>
            <!-- 填写时间 -->
            <el-form-item label="填写时间" prop="createdTime" style="width: 240px;">
                <el-date-picker v-model="formdata.createdTime" type="date" value-format="YYYY-MM-DD" />
            </el-form-item>
            <!-- 按钮 -->
            <el-form-item>
                <el-button type="primary" @click="queryBtn">查询</el-button>
                <el-button @click="resetBtn">重置</el-button>
            </el-form-item>
            <!-- 表格顶部操作 -->
            <div style="margin-bottom: 5px;">
                <el-button type="primary" @click="addBtn" v-if="canAdd">新建</el-button>
            </div>
        </el-form>
        <!-- 动态列表显示 -->
        <el-table :data="tableData" border style="width: 100%" v-loading="tableLoading" @row-dblclick="dbRowClick" :header-cell-style="{background: '#f5f7fa'}">
            <el-table-column type="index" label="序号" width="55" align="center" :index="indexMethod" />
            <!-- 动态表头列 -->
            <template v-for="(column, index) in tableTitles" :key="index">
                <!-- 单独处理某个字段时，要先在这里判断不显示 -->
                <el-table-column 
                    v-if="
                    column.prop !== 'camera_list' 
                    && column.prop !== 'insect_list'
                    && column.prop !== 'icon' 
                    && column.prop !== 'cover_image'
                    && column.prop !== 'picture_path'
                    && column.prop !== 'picture_url'
                    && column.prop !== 'insect_image_url'
                    && column.prop !== 'variety_image'
                    && column.prop !== 'growth_image_url'
                    && column.prop !== 'device_icon_url'
                    "
                    :prop="column.prop" 
                    :label="column.label" 
                    :min-width="column.width" 
                    :show-overflow-tooltip="true"
                    :formatter="(column.prop == 'icon_position' || column.prop == 'device_location') ? changeRow : undefined"
                />

                <!-- camera_list列使用自定义模板 -->
                <el-table-column 
                    v-else-if="column.prop === 'camera_list'"
                    :prop="column.prop" 
                    :label="column.label" 
                    :min-width="column.width" 
                    :show-overflow-tooltip="true"
                >
                    <template #default="scope">
                        <div v-if="scope.row.camera_list && Array.isArray(scope.row.camera_list)">
                            <div v-for="(item, idx) in scope.row.camera_list" :key="idx">
                                {{ item.camera_name }}，{{ item.camera_url }}，{{ item.equipment_onofflinetype }}
                            </div>
                        </div>
                        <span v-else>{{ scope.row[column.prop] }}</span>
                    </template>
                </el-table-column>

                <!-- 宣传图片 -->
                 <el-table-column 
                    v-else-if="column.prop === 'cover_image'"
                    :prop="column.prop" 
                    :label="column.label" 
                    :min-width="column.width" 
                    :show-overflow-tooltip="true"
                >
                    <template #default="scope">
                        <div class="thumbnail-container">
                            <el-image 
                                v-if="scope.row.cover_image && scope.row.cover_image.length > 0"
                                :src="scope.row.cover_image[0]" 
                                :preview-src-list="scope.row.cover_image"
                                fit="cover"
                                class="thumbnail-image"
                                :initial-index="0"
                                :hide-on-click-modal="true"
                                :preview-teleported="true"
                                lazy
                            >
                            </el-image>
                        </div>
                    </template>
                </el-table-column>
                <!-- 图标图片回显 -->
                <el-table-column 
                    v-else-if="column.prop === 'icon'"
                    :prop="column.prop" 
                    :label="column.label" 
                    :min-width="column.width" 
                    :show-overflow-tooltip="true"
                >
                    <template #default="scope">
                        <div class="thumbnail-container">
                            <el-image 
                                v-if="scope.row.icon && scope.row.icon.length > 0"
                                :src="scope.row.icon[0]" 
                                :preview-src-list="scope.row.icon"
                                fit="cover"
                                class="thumbnail-image"
                                :initial-index="0"
                                :hide-on-click-modal="true"
                                :preview-teleported="true"
                                lazy
                            >
                            </el-image>
                        </div>
                    </template>
                </el-table-column>
                <!-- 农特产品-人参果相关数据-图片处理 -->
                <el-table-column 
                    v-else-if="column.prop === 'picture_path'"
                    :prop="column.prop" 
                    :label="column.label" 
                    :min-width="column.width" 
                    :show-overflow-tooltip="true"
                >
                    <template #default="scope">
                        <div class="thumbnail-container">
                            <el-image 
                                v-if="scope.row.picture_path && scope.row.picture_path.length > 0"
                                :src="scope.row.picture_path[0]" 
                                :preview-src-list="scope.row.picture_path"
                                fit="cover"
                                class="thumbnail-image"
                                :initial-index="0"
                                :hide-on-click-modal="true"
                                :preview-teleported="true"
                                lazy
                            >
                            </el-image>
                        </div>
                    </template>
                </el-table-column>
                <!-- 中藏药产业-石渠冬虫夏草相关数据 -->
                <el-table-column 
                    v-else-if="column.prop === 'picture_url'"
                    :prop="column.prop" 
                    :label="column.label" 
                    :min-width="column.width" 
                    :show-overflow-tooltip="true"
                >
                    <template #default="scope">
                        <div class="thumbnail-container">
                            <el-image 
                                v-if="scope.row.picture_url && scope.row.picture_url.length > 0"
                                :src="scope.row.picture_url[0]" 
                                :preview-src-list="scope.row.picture_url"
                                fit="cover"
                                class="thumbnail-image"
                                :initial-index="0"
                                :hide-on-click-modal="true"
                                :preview-teleported="true"
                                lazy
                            >
                            </el-image>
                        </div>
                    </template>
                </el-table-column>
                <!-- 牧草产业/产业园物联网监管-园区物联网监控 -->
                <el-table-column 
                    v-else-if="column.prop === 'insect_image_url'"
                    :prop="column.prop" 
                    :label="column.label" 
                    :min-width="column.width" 
                    :show-overflow-tooltip="true"
                >
                    <template #default="scope">
                        <div class="thumbnail-container">
                            <el-image 
                                v-if="scope.row.insect_image_url && scope.row.insect_image_url.length > 0"
                                :src="scope.row.insect_image_url[0]" 
                                :preview-src-list="scope.row.insect_image_url"
                                fit="cover"
                                class="thumbnail-image"
                                :initial-index="0"
                                :hide-on-click-modal="true"
                                :preview-teleported="true"
                                lazy
                            >
                            </el-image>
                        </div>
                    </template>
                </el-table-column>
                <!-- 牧草产业-全县品种结构分析-重要品种种植分布 -->
                 <el-table-column 
                    v-else-if="column.prop === 'variety_image'"
                    :prop="column.prop" 
                    :label="column.label" 
                    :min-width="column.width" 
                    :show-overflow-tooltip="true"
                >
                    <template #default="scope">
                        <div class="thumbnail-container">
                            <el-image 
                                v-if="scope.row.variety_image && scope.row.variety_image.length > 0"
                                :src="scope.row.variety_image[0]" 
                                :preview-src-list="scope.row.variety_image"
                                fit="cover"
                                class="thumbnail-image"
                                :initial-index="0"
                                :hide-on-click-modal="true"
                                :preview-teleported="true"
                                lazy
                            >
                            </el-image>
                        </div>
                    </template>
                </el-table-column>
                <!-- 牧草产业-德玛示范园区-涨势记录 -->
                <el-table-column 
                    v-else-if="column.prop === 'growth_image_url'"
                    :prop="column.prop" 
                    :label="column.label" 
                    :min-width="column.width" 
                    :show-overflow-tooltip="true"
                >
                    <template #default="scope">
                        <div class="thumbnail-container">
                            <el-image 
                                v-if="scope.row.growth_image_url && scope.row.growth_image_url.length > 0"
                                :src="scope.row.growth_image_url[0]" 
                                :preview-src-list="scope.row.growth_image_url"
                                fit="cover"
                                class="thumbnail-image"
                                :initial-index="0"
                                :hide-on-click-modal="true"
                                :preview-teleported="true"
                                lazy
                            >
                            </el-image>
                        </div>
                    </template>
                </el-table-column>
                <!-- 牧草-德玛示范园区-设备分布 -->
                 <el-table-column 
                    v-else-if="column.prop === 'device_icon_url'"
                    :prop="column.prop" 
                    :label="column.label" 
                    :min-width="column.width" 
                    :show-overflow-tooltip="true"
                >
                    <template #default="scope">
                        <div class="thumbnail-container">
                            <el-image 
                                v-if="scope.row.device_icon_url && scope.row.device_icon_url.length > 0"
                                :src="scope.row.device_icon_url[0]" 
                                :preview-src-list="scope.row.device_icon_url"
                                fit="cover"
                                class="thumbnail-image"
                                :initial-index="0"
                                :hide-on-click-modal="true"
                                :preview-teleported="true"
                                lazy
                            >
                            </el-image>
                        </div>
                    </template>
                </el-table-column>

                <!-- insect_list列使用自定义模板 -->
                <el-table-column 
                    v-else-if="column.prop === 'insect_list'"
                    :prop="column.prop" 
                    :label="column.label" 
                    :min-width="column.width" 
                    :show-overflow-tooltip="true"
                >
                    <template #default="scope">
                        <div v-if="scope.row.insect_list && Array.isArray(scope.row.insect_list)">
                            <div v-for="(item, idx) in scope.row.insect_list" :key="idx">
                                {{ item.insect_name }}，{{ item.insect_count }}，{{ item.insect_threshold }}
                            </div>
                        </div>
                        <span v-else>{{ scope.row[column.prop] }}</span>
                    </template>
                </el-table-column>
            </template>
            <el-table-column label="操作" min-width="200" fixed="right">
                <template #default="scope">
                    <el-button size="small" @click="handleView(scope.$index, scope.row)">查看</el-button>
                    <el-button size="small" type="primary" @click="handleEdit(scope.$index, scope.row)" v-if="canEdit">编辑</el-button>
                    <el-button size="small" type="danger" @click="handleDelete(scope.$index, scope.row)" v-if="canDelete">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页组件 -->
        <PageNation 
            :total="total" 
            v-model:currentPage="currentPage" 
            v-model:pageSize="pageSize"
            @current-change="handlePageChange" 
            @size-change="handleSizeChange" 
        />
    </div>
    <CEdit ref="cEditRef" :key="cEditKey" @refreshTable="refreshTable" />
</template>
<script setup>
import { PermissionHelper } from "@/utils/permissionHelper.js";
import {dayjs} from 'element-plus';
import { ElMessageBox } from 'element-plus'
import PageNation from '@/components/PageNation.vue'
import api from '@/api/ReportSystem/DataManage/DataManage.js'
import CEdit from '@/views/ReportSystem/DataManage/CEdit.vue'

const formdata = reactive({
    statisticalYear: '',
    createdId: '',
    createdTime: '',
    category: [3,33],
})
const cEditRef = ref(null)//弹框
const cEditKey = ref(0) // 用于强制重新渲染 CEdit 组件
const personArr = ref([]) //负责人下拉列表
const formRef = ref(null) // 表单引用

// 分页相关数据
const currentPage = ref(1) // 当前页码
const pageSize = ref(10) // 每页显示条数
const total = ref(0) // 总条数
// 权限状态
const tokenInfo = ref(null);// Token 信息
const permissionService = ref(null);//权限服务
const hasPermission = ref(false);//是否有权限
const canView = ref(false);
const canAdd = ref(false);
const canEdit = ref(false);
const canDelete = ref(false);

onMounted(async () => {
    // 页面初始化，显示第一个大屏表格
    handleCategory(formdata.category)
    // 负责人和创建人下拉列表
    api.getUserList().then((res) => {
        personArr.value = res.value || []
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
// 大屏分类
const loadAddrData = (node, resolve) => {
    if (node.level === 0) {
        // 加载牧草一级菜单
        api.initBigScr().then((res) => {
            res.value.forEach(item => {
                if (item.RecordId == '3') {
                    const data = item.Children.map(itemList => ({
                        value: itemList.RecordId,
                        label: itemList.Name,
                        leaf: false
                    }));
                    resolve(data);
                }
            })
        });
    } else {
        // 加载二级分类
        api.bigScrDetail(node.data.value).then((res) => {
            const data = res.value.map(item => ({
                value: item.RecordId,
                label: item.BusinessName,
                leaf: node.level >= 1 // 最多显示两级分类
            }));
            resolve(data);
        });
    }
};

// 切换分类，加载表格
const handleCategory = (val) => {
    initTableData(val[0], val[1])
}

// 列表渲染-标题
const tableTitles = ref([])
const tableShowTiele = async (category) => {
    try {
        // 根据当前选择的分类获取表头
        await api.tableTiele(category).then((res) => {
            tableTitles.value = res.data.queryListTemplate.columns.map(item => ({
                prop: item.field,
                label: item.label,
                width: 180
            }))
        })
    } catch (error) {
        console.error('获取表头数据失败:', error)
    }
}
// 列表渲染-表格
const tableLoading = ref(false)
const tableData = ref([])
const tableShowList = async (product, category) => {
    tableLoading.value = true
    try {
        // 根据选择的分类获取表格数据，添加分页参数
        await api.tableList(`statisticalYear=${formdata.statisticalYear}&userId=${formdata.createdId}&createdTime=${formdata.createdTime}&screenId=${product}&businessTypeId=${category}&$top=${pageSize.value}&$skip=${pageSize.value * (currentPage.value - 1)}&$count=true&$orderby=CreatedTime desc`).then((res) => {
            let arrList = []
            res.value.map(item => {
                arrList.push(Object.assign({}, JSON.parse(item.DisplayContent), { RecordId: item.RecordId },{CreatedByName:item.CreatedByName},{created_time:dayjs(item.CreatedTime).format('YYYY-MM-DD HH:mm:ss')}))
            })
            tableData.value = arrList
            // 设置总条数
            total.value = res['@odata.count'] || 0
            tableLoading.value = false
        })
    } catch (error) {
        // 设置空数据，防止页面出错
        tableData.value = []
        total.value = 0
    }
}
// 初始化表格数据
const initTableData = async (product, category) => {
    await Promise.all([
        tableShowTiele(category),
        tableShowList(product, category)
    ])
}

// 列表查询
let queryBtn = () => {
    currentPage.value = 1// 重置到第一页
    initTableData(formdata.category[0],formdata.category[1])//重载表格
}
// 点击重置
const resetBtn = () => {
    formRef.value.resetFields()
}
// 编辑行
const handleEdit = (index, row) => {
    // 更新 key 值强制重新渲染组件
    cEditKey.value += 1
    // 使用 nextTick 确保 DOM 更新后再打开弹窗
    nextTick(() => {
        cEditRef.value.showDialog("edit", formdata.category[1], row.RecordId, row)
    })
}
// 双击行查看
const dbRowClick=(row)=>{
    handleView("", row)
}
// 查看行
const handleView = (index, row) => {
    cEditKey.value += 1
    nextTick(() => {
        cEditRef.value.showDialog("view", formdata.category[1], row.RecordId, row)
    })
}
// 新建
const addBtn = () => {
    cEditKey.value += 1
    // 使用 nextTick 确保 DOM 更新后再打开弹窗
    nextTick(() => {
        cEditRef.value.showDialog("add", formdata.category[1])
    })
}
// 删除行
const handleDelete = (index, row) => {
    ElMessageBox.confirm('确定要删除这条数据吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    }).then(() => {
        api.tableRowDel(row.RecordId).then(() => {
            // 如果当前页只有一条数据且不是第一页，则回到上一页
            if (tableData.value.length === 1 && currentPage.value > 1) {
                currentPage.value -= 1
            }
            // 重新加载数据
            initTableData(formdata.category[0],formdata.category[1])
        })
    })
}
// 页码变化处理
const handlePageChange = (page) => {
    currentPage.value = page
    // 重新加载数据
    initTableData(formdata.category[0],formdata.category[1])
}

// 每页显示条数变化处理
const handleSizeChange = (size) => {
    pageSize.value = size
    // 重置到第一页
    currentPage.value = 1
    // 重新加载数据
    initTableData(formdata.category[0],formdata.category[1])
}
// 刷新列表数据
const refreshTable = () => {
    // 重新加载数据
    initTableData(formdata.category[0],formdata.category[1])
}

// 计算连续序号的方法
const indexMethod = (index) => {
    return (currentPage.value - 1) * pageSize.value + index + 1
}

// 处理icon_position字段
const changeRow = (row, column, cellValue) => {
    if (column.property === 'icon_position') {
        if (cellValue && typeof cellValue === 'object') {
           return `${row.icon_position.lat}, ${row.icon_position.lng}`
        }
    }else if (column.property === 'device_location') {
        if (cellValue && typeof cellValue === 'object') {
           return `${row.device_location.lat}, ${row.device_location.lng}`
        }
    }
    return cellValue
}
</script>
<style scoped lang="less">
.el-table {
    flex: 1;
    overflow: auto;
}

.thumbnail-container {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 50px;
    height: 50px;
}

.thumbnail-image {
    width: 50px;
    height: 50px;
    border-radius: 4px;
    cursor: pointer;
    transition: transform 0.2s ease;
    
    &:hover {
        transform: scale(1.05);
    }
}

.image-error, .no-image {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 50px;
    height: 50px;
    background-color: #f5f7fa;
    border-radius: 4px;
    color: #909399;
    font-size: 12px;
    
    .el-icon {
        font-size: 16px;
        margin-bottom: 2px;
    }
}
</style>