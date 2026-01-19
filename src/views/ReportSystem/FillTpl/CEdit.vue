<template>
    <el-dialog v-model="ceditModel" append-to-body :title="method" width="1010" :close-on-click-modal="false" top="15px">
        <el-form :model="formdata" ref="ruleFormRef" :rules="rules" label-width="110" :inline="true">
            <el-tabs type="border-card" v-model="activeTab">
                <el-tab-pane label="（1）基本信息" name="1">
                    <!-- 表单模板名称 -->
                    <el-form-item label="模板名称" prop="templateName" style="width: 320px;">
                        <el-input v-model="formdata.templateName" :disabled="isAdd == 'radio'" />
                    </el-form-item>
                    <!-- 表单填报频率 -->
                    <el-form-item label="填报频率" prop="templateFrequency" style="width: 320px;">
                        <el-select v-model="formdata.templateFrequency" :disabled="isAdd == 'radio'">
                            <el-option label="1月/次" value="5" />
                            <el-option label="3月/次" value="6" />
                            <el-option label="6月/次" value="7" />
                            <el-option label="1年/次" value="8" />
                        </el-select>
                    </el-form-item>
                    <!-- 表单填报要求 -->
                    <el-form-item label="表单填报要求" prop="templateDescription" style="width: 320px;">
                        <el-mention v-model="formdata.templateDescription" type="textarea" resize="none"
                            :disabled="isAdd == 'radio'" />
                    </el-form-item>
                    <!-- 表单推送时间 -->
                    <el-form-item label="表单推送时间" prop="templatePushTime" style="width: 320px;">
                        <el-date-picker v-model="formdata.templatePushTime" type="datetime"
                            value-format="YYYY-MM-DD HH:mm:ss" :disabled="isAdd == 'radio'" />
                    </el-form-item>
                    <!-- 填报截至时间 -->
                    <el-form-item label="填报截至时间" prop="templateDeadlineTime" style="width: 320px;">
                        <el-date-picker v-model="formdata.templateDeadlineTime" type="date" value-format="YYYY-MM-DD"
                            :disabled="isAdd == 'radio'" />
                    </el-form-item>
                </el-tab-pane>
                <el-tab-pane label="（2）模板信息" name="2" style="height: 380px; overflow: auto;">
                    <table class="tableTpl">
                        <thead>
                            <tr>
                                <th width="120">标题名称</th>
                                <th width="120">二级标题</th>
                                <th width="120">文本类型</th>
                                <th width="120">参数</th>
                                <th width="120">数值</th>
                                <th width="120">单位</th>
                                <th width="120">操作</th>
                            </tr>
                        </thead>
                    </table>
                    <div class="divBody">
                        <div v-for="(row, rowIndex) in dynamicRows" class="dynamicRow" :key="rowIndex">
                            <div class="dv firstItem">
                                <el-input v-model="row.title" size="small" style="width: 100px;" :disabled="isAdd == 'radio'" />
                            </div>
                            <div class="dv secondItem">
                                <el-input v-model="row.sub_title" size="small" style="width: 100px;" :disabled="isAdd == 'radio'" />
                            </div>
                            <div class="boxItem">
                                <div v-for="(item, itemIndex) in row.rows" :key="itemIndex"
                                    style="display: flex; align-items: center; margin-bottom: 5px;">
                                    <div class="dv divItem">
                                        <el-select v-model="item.component" size="small" style="width: 100px;" :disabled="isAdd == 'radio'">
                                            <el-option label="输入框" value="input" />
                                            <el-option label="单选框" value="radio" />
                                            <el-option label="多选框" value="checkbox" />
                                        </el-select>
                                    </div>
                                    <div class="dv divItem">
                                        <el-input v-model="item.label" size="small" :disabled="isAdd == 'radio'" />
                                    </div>
                                    <div class="dv divItem">
                                        <!-- 根据了类型显示不同的组件 -->
                                        <el-input v-if="item.component === 'input'" v-model="item.componentParams" size="small" :disabled="item.component == 'input'" />
                                        <el-input v-else-if="item.component === 'radio' || item.component === 'checkbox'"
                                            v-model="item.componentParams" size="small" placeholder="多个值请用英文逗号分割"
                                            :disabled="item.component == 'input' || isAdd == 'radio'" />
                                    </div>
                                    <div class="dv divItem">
                                        <el-input v-model="item.unit" size="small" :disabled="isAdd == 'radio'" />
                                    </div>
                                    <div style="width: 63px;display: inline-block;text-align: right;">
                                        <el-button size="small" type="danger"
                                            @click="delItem(rowIndex, itemIndex)" :disabled="isAdd == 'radio'">删除</el-button>
                                    </div>
                                </div>
                            </div>
                            <div style="display: inline-block;">
                                &nbsp;&nbsp;
                                <el-button size="small" type="primary" @click="addItem(rowIndex)" :disabled="isAdd == 'radio'">添加</el-button>
                            </div>
                        </div>
                    </div>
                    <div align="center">
                        <el-button size="small" type="primary" @click="addRows()" :disabled="isAdd == 'radio'">添加</el-button>
                    </div>
                </el-tab-pane>
                <el-tab-pane label="（3）填报范围" name="3">
                    <div style="margin-left: 10px;">
                        <el-checkbox 
                            :model-value="isAllLeftSelected" 
                            :indeterminate="isAllLeftIndeterminate"
                            @change="handleSelectAll" 
                            :disabled="isAdd == 'radio'">
                            石渠县（ 已选：{{ selectedEnterpriseIds.length }} / {{ enterpriseLength }} ）
                        </el-checkbox>
                    </div>
                    <div>
                        <!-- 左侧父级列表（类似 el-tabs 的 tab 列表） -->
                        <div class="scroll-container">
                            <div class="left-list-container">
                                <div v-for="(item, index) in pageEnterpriseTree" 
                                    :key="item.enterpriseId || index"
                                    class="left-list-item" 
                                    :class="{ 'active': selectedRowIndex === index }"
                                    @click="handleLeftItemClick(index, item)"
                                >
                                    <!-- 父级 checkbox -->
                                    <el-checkbox 
                                        :model-value="isParentSelected(item)"
                                        :indeterminate="isParentIndeterminate(item)"
                                        @change="(checked) => handleParentCheckboxChange(checked, item)"
                                        :disabled="isAdd == 'radio'"
                                    >
                                    </el-checkbox>
                                    <span class="item-name">
                                        <span class="item-name-text" :title="item.enterpriseName">{{ item.enterpriseName }}</span>
                                        <span class="item-count" v-if="item.children && item.children.length">（ {{ getSelectedChildCount(item) }} / {{ item.children.length }} ）</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <!-- 右侧子级列表（类似 el-tabs 的内容区域） -->
                        <div class="right-child-container" style="max-height: 200px; overflow-y: auto;border: 1px solid #ebeef5;margin:0 5px;">
                            <template v-if="activeThirdEnterpriseList && activeThirdEnterpriseList.length">
                                <el-row :gutter="24">
                                    <el-col v-for="(child, index) in activeThirdEnterpriseList" :span="index == 0 && maskRef === 'xz' ? 24 : 8" 
                                        :key="child.enterpriseId || index">
                                        <el-checkbox :model-value="selectedEnterpriseIds.includes(child.enterpriseId)"
                                            @change="(checked) => handleChildCheckboxChange(checked, child)"
                                            :disabled="isAdd == 'radio'">
                                            {{ child.enterpriseName }}
                                        </el-checkbox>
                                    </el-col>
                                </el-row>
                            </template>
                            <div v-else class="no-children" style="color:#909399;font-size:13px;padding-top:8px;">
                                暂无子级单位
                            </div>
                        </div>
                    </div>
                    <el-divider />
                    <el-checkbox v-model="formdata.isTownApproval" label="配置审批流程" :value="true"
                        :disabled="isAdd == 'radio'" />
                    <el-text class="mx-1" type="danger">（勾选后，上报的表单将自动添加至审批流，需乡镇监管用户审批）</el-text>
                    <el-steps style="max-width: 600px" :active="4" align-center>
                        <el-step title="主体提报" description="" />
                        <el-step title="乡镇审核" description="" />
                        <el-step title="县级审核" description="" />
                        <el-step title="县级归档" description="" />
                    </el-steps>
                </el-tab-pane>
                <el-tab-pane label="下发记录" name="4" v-if="isAdd == 'radio'">
                    <el-table :data="detailTable" border style="width: 100%" v-loading="tableLoading">
                        <el-table-column type="index" label="序号" width="55" align="center" />
                        <el-table-column prop="createdTime" label="表单推送时间" width="180" :formatter="(row, column, cellValue, index)=>{
                            return dayjs(cellValue).format('YYYY-MM-DD HH:mm:ss')
                        }"/>
                        <el-table-column prop="templateDeadlineTime" label="填报截至日期" width="120" :formatter="(row, column, cellValue, index)=>{
                            return dayjs(cellValue).format('YYYY-MM-DD')
                        }"/>
                        <el-table-column prop="templateNo" label="表单编号" min-width="130" />
                        <el-table-column prop="templateName" label="表单名称" width="180" />
                        <el-table-column prop="templateFormStatus" label="表单状态" width="90" />
                        <el-table-column prop="formStatus" label="填报状态" width="90" />
                    </el-table>
                </el-tab-pane>
            </el-tabs>
        </el-form>
        <template #footer>
            <span class="dialog-footer">
                <el-button @click="ceditModel = false">取消</el-button>
                <el-button type="primary" @click="prevTab" v-if="activeTab != '1' && activeTab != '4'">上一步</el-button>
                <el-button type="primary" @click="nextTab" v-if="activeTab != '3' && activeTab != '4'">下一步</el-button>
                <el-button type="primary" @click="save" v-if="activeTab == '3' && isAdd != 'radio'">保存</el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup>
import { ElMessage } from 'element-plus'
import api from '@/api/ReportSystem/FillTpl/index.js'
import {dayjs} from 'element-plus';

const formdata = reactive({
    templateName: "",
    templateFrequency: "",
    templateDescription: "",
    templatePushTime: "",
    templateDeadlineTime: "",
    isTownApproval: false,
    templateNo: "",
    templateType: "",// 乡镇，企业
})
// 定义状态变量
const ceditModel = ref(false) // 详情弹框状态
const method = ref()// 操作类型
const activeTab = ref('1') // 当前激活的标签页
const maskRef = ref("")
const secondEnterpriseList = ref([]) // 二级单位列表
const thirdEnterpriseList = ref([]) // 三级单位列表
const tableLoading = ref(false) // 表格加载状态
const detailTable = ref([]) // 表格数据
const { proxy } = getCurrentInstance();
const ruleFormRef = ref(null)// 表单校验实例
const isAdd = ref("") // 是否新增
const selectedEnterpriseIds = ref([])//所有选中的单位Ids
const selectedRowIndex = ref(-1) // 当前选中的行索引（左侧“tab”）
const rowRightDataMap = ref({}) // 存储每行对应的右侧数据ID列表，key为enterpriseId（目前暂未使用，保留扩展）

const enterpriseTree = ref([]);//所有单位树
const pageEnterpriseTree = ref([]);// 当前页面上会用到的二级及三级树

// 打开弹框 
const showDialog = async (type, rowData, title) => {
    ceditModel.value = true
    maskRef.value = title
    isAdd.value = type
    selectedRowIndex.value = -1 // 重置选中状态
    rowRightDataMap.value = {} // 重置行数据映射
    const loading = proxy.$loading();//添加遮罩层
    // 获取二级单位列表
    await api.descInfo().then((res) => {
        secondEnterpriseList.value = res.data.list.map(item => {
            return {
                enterpriseId: item.enterpriseId,
                enterpriseName: item.enterpriseName,
            }
        });
    });
    // 获取三级单位列表
    await api.allThirdEnterpriseList().then((res) => {
        thirdEnterpriseList.value = res.value.map(m => {
            return {
                enterpriseId: m.EnterpriseId,
                enterpriseName: m.EnterpriseName,
                enterpriseType: m.EnterpriseType,
                pid: m.Pid,
            }
        })
    });
    // 下发详情列表
    api.childList(`templateNo=${rowData.templateNo}`).then((res) => {
        detailTable.value = res.data.list || []
        tableLoading.value = false
    })

    enterpriseTree.value = buildEnterpriseTree();

    // 设置标题
    if (title === "xz") {
        formdata.templateType = "202511180004"
        // method.value = type=="add"?"乡镇填报新增":"乡镇填报编辑"
        if (type === "add") {
            method.value = "乡镇填报新增"
        } else if (type === "edit") {
            method.value = "乡镇填报编辑"
        } else {
            method.value = "乡镇填报查看"
        }
        pageEnterpriseTree.value = getNeedEnterpriseList("202511180004");
        // 默认选中第一条
        selectedRowIndex.value = pageEnterpriseTree.value.length > 0 ? 0 : -1
    } else if (title === "qy") {
        formdata.templateType = "202511180003"
        // method.value = type=="add"?"企业填报新增":"企业填报编辑"
        if (type === "add") {
            method.value = "企业填报新增"
        } else if (type === "edit") {
            method.value = "企业填报编辑"
        } else {
            method.value = "企业填报查看"
        }
        pageEnterpriseTree.value = getNeedEnterpriseList("202511180003");
        // 默认选中第一条
        selectedRowIndex.value = pageEnterpriseTree.value.length > 0 ? 0 : -1
    }
    // 编辑回显
    if (type == "edit" || type == "radio") {
        formdata.templateNo = rowData.templateNo,
        api.editShow(`templateNo=${rowData.templateNo}`).then(async (res) => {
            formdata.templateName = res.data.templateName;
            formdata.templateFrequency = res.data.templateFrequency
            formdata.templateDescription = res.data.templateDescription
            formdata.templatePushTime = res.data.templatePushTime
            formdata.templateDeadlineTime = res.data.templateDeadlineTime
            formdata.isTownApproval = res.data.isTownApproval
            formdata.templateType = res.data.templateType
            // 复选框回显
            selectedEnterpriseIds.value = res.data.pushRanges 
            // 解析dynamicRows数据
            if (res.data.templeData) {
                // dynamicRows.value = JSON.parse(res.data.templeData)
                dynamicRows.value = reverseTransform(JSON.parse(res.data.templeData))
            }
        }).finally(() => {
            loading.close()//关闭遮罩层
        })
    }else if(type == "add"){
        loading.close()//关闭遮罩层
    }
}

//下一步
const nextTab = () => {
    ruleFormRef.value.validate((valid)=>{
        if(activeTab.value=="1"){
            if(valid){
                const currentTab = parseInt(activeTab.value)
                if (currentTab < 3) {
                    activeTab.value = String(currentTab + 1)
                }
            }
        }else if(activeTab.value=="2"){
            if(dynamicRows.value.length==0){
                ElMessage.error("请填写模板信息")
            }else{
                const currentTab = parseInt(activeTab.value)
                if (currentTab < 3) {
                    activeTab.value = String(currentTab + 1)
                }
            }
        }
    })
}

//上一步
const prevTab = () => {
    const currentTab = parseInt(activeTab.value)
    if (currentTab > 1) {
        activeTab.value = String(currentTab - 1)
    }
}

/**
 * 构建二级和三级单位树
 */
const buildEnterpriseTree = () => {
    const enterpriseTree = []
    for (let i = 0; i < secondEnterpriseList.value.length; i++) {
        const item = secondEnterpriseList.value[i];
        const second = {
            ...item,
            children: []
        }
        enterpriseTree.push(second);
        second.children = thirdEnterpriseList.value.filter(f => f.pid === second.enterpriseId);
    }
    return enterpriseTree;
}

/**
 * 获取指定类型的单位及三级单位
 * @param enterpirseType 企业类型： 202511180004-乡镇 202511180003-企业 
 */
const getNeedEnterpriseList = (enterpirseType) => {
    const qyTree = [];
    for (let i = 0; i < enterpriseTree.value.length; i++) {
        const item = enterpriseTree.value[i];
        const threeList = (enterpriseTree.value[i].children?.filter(f => f.enterpriseType === enterpirseType) || []).map(child => ({
            ...child,
            isSelected: false, // 默认未选中
        }));
        const xxx = {
            enterpriseId: item.enterpriseId,
            enterpriseName: item.enterpriseName,
            isSelected: false, // 默认未选中
            children: threeList
        };
        // 乡镇所有二级都要；企业时只要存在企业类型的三级单位时才要
        if (enterpirseType === "202511180004") {
            xxx.children.unshift({
                enterpriseId: item.enterpriseId,
                enterpriseName: item.enterpriseName,
                isSelected: false
            });
            qyTree.push(xxx);
        } else if (xxx.children.length > 0) {
            qyTree.push(xxx);
        }
    }
    return qyTree;
}

// 当前激活的父级（类似 el-tabs 的当前 tab）
const activeThirdEnterpriseList = computed(() => {
    if (selectedRowIndex.value < 0) return null;
    return pageEnterpriseTree.value[selectedRowIndex.value].children || [];
});

const enterpriseLength = computed(() => {
    return pageEnterpriseTree.value.reduce((acc, item) => {
        return acc + (item.children || []).length;
    }, 0);
})

// 顶部"石渠县"是否全选
const isAllLeftSelected = computed(() => {
    if (enterpriseLength.value === 0) return false;
    return selectedEnterpriseIds.value.length >= enterpriseLength.value;
})

// 顶部"石渠县"是否半选（部分选中）
const isAllLeftIndeterminate = computed(() => {
    if (enterpriseLength.value === 0) return false;
    return selectedEnterpriseIds.value.length > 0 && selectedEnterpriseIds.value.length < enterpriseLength.value;
})

// 顶部“石渠县”全选 / 取消全选
const handleSelectAll = (checked) => {
    let ids = [];
    pageEnterpriseTree.value.forEach(item => {
        item.children.forEach(child => {
            ids.push(child.enterpriseId);
        });
    });
    if (checked) {
        selectedEnterpriseIds.value = ids;
    } else {
        selectedEnterpriseIds.value = [];
    }
}

// 判断某个父级是否"全选了自己及其子级"
const isParentSelected = (parent) => {
    const ids = parent.children.map(e => e.enterpriseId);
    if (!ids.length) return false;
    return ids.every(id => selectedEnterpriseIds.value.includes(id));
}

// 判断某个父级是否"半选"（部分子级被选中）
const isParentIndeterminate = (parent) => {
    const ids = parent.children.map(e => e.enterpriseId);
    if (!ids.length) return false;
    const selectedCount = ids.filter(id => selectedEnterpriseIds.value.includes(id)).length;
    return selectedCount > 0 && selectedCount < ids.length;
}

// 父级 checkbox 变化：选中 / 取消选中自己及其所有子级
const handleParentCheckboxChange = (checked, parent) => {
    const ids = parent.children.map(e => e.enterpriseId);
    if (checked) {
        const set = new Set(selectedEnterpriseIds.value);
        ids.forEach(id => set.add(id));
        selectedEnterpriseIds.value = Array.from(set);
    } else {
        const removeSet = new Set(ids);
        selectedEnterpriseIds.value = selectedEnterpriseIds.value.filter(id => !removeSet.has(id));
    }
}

// 子级 checkbox 变化：只影响当前子级
const handleChildCheckboxChange = (checked, child, parent) => {
    const id = child.enterpriseId;
    if (checked) {
        if (!selectedEnterpriseIds.value.includes(id)) {
            selectedEnterpriseIds.value.push(id);
        }
    } else {
        selectedEnterpriseIds.value = selectedEnterpriseIds.value.filter(x => x !== id);
    }
}

// 计算某个父级下已选中的子级数量
const getSelectedChildCount = (parent) => {
    const children = parent.children || [];
    return children.filter(c => selectedEnterpriseIds.value.includes(c.enterpriseId)).length;
}

// 点击左侧父级项（tab），切换当前显示的子级列表
const handleLeftItemClick = (index, item) => {
    selectedRowIndex.value = index;
}

// 添加行
const dynamicRows = ref([]) // 存储动态添加的行数据
const addRows = () => {
    // 添加新行数据到数组
    dynamicRows.value.push({
        id: Date.now(), // 使用时间戳作为唯一ID
        title: '',
        sub_title: '',
        rows: [{
            component: 'input', // 默认选中输入框
            label: '',
            componentParams: '',
            unit: ''
        }]
    })
}
// 添加每行的子项
const addItem = (rowIndex) => {
    // 在指定行的rows数组中添加新项
    dynamicRows.value[rowIndex].rows.push({
        component: 'input', // 默认选中输入框
        label: '',
        componentParams: '',
        unit: ''
    });
}

// 删除动态行
const delItem = (rowIndex, itemIndex) => {
    // 如果itemIndex存在，则删除指定行的特定项
    if (dynamicRows.value[rowIndex].rows.length > 1) {
        dynamicRows.value[rowIndex].rows.splice(itemIndex, 1);
    } else {
        dynamicRows.value.splice(rowIndex, 1);
    }
}

// 工具类函数-提交
function transformData(data) {
    return data.map(item => ({
        title: item.title,
        rows: [
            {
                sub_title: item.sub_title,
                rows: item.rows.map((r, index) => ({
                    type: "number",
                    label: r.label,
                    component: r.component,
                    componentParams: r.componentParams,
                    placeholder: r.component === "input" ? "请输入" : "请选择",
                    unit: r.unit,
                    required: index === 0, // 第一个必填，可按需调整
                    field: generateField(item.title, item.sub_title, r.label),
                    allow_null: false
                }))
            }
        ]
    }));
}
function generateField(title, subTitle, label) {
    return (
        title.replace(/\s+/g, "_") + "_" +
        subTitle.replace(/\s+/g, "_") +
        "_" +
        label.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, "_").toLowerCase()
    );
}
// 工具类函数-回显
function reverseTransform(data) {
    if (!data || data.length === 0) return [];
    return data.map(item => {
        const group = item.rows[0]; // 每个 title 下只有一个 sub_title 组

        return {
            title: item.title,
            sub_title: group.sub_title,
            rows: group.rows.map(r => ({
                unit: r.unit,
                label: r.label,
                component: r.component,
                componentParams: r.componentParams
            }))
        };
    });
}
// 表单校验
const rules=reactive({
    // 模板名称
    templateName:[
        { required: true, message: "请输入模板名称", trigger: 'blur' },
    ],
    // 填报频率
    templateFrequency:[   
        { required: true, message: "请选择填报频率", trigger: 'change' }
    ],
    //表单填报要求
    templateDescription:[
        { required: true, message: "请输入表单填报要求", trigger: 'blur' },
    ],
    //表单推送时间
    templatePushTime:[
        { required: true, message: "请选择填报时间", trigger: 'change' }
    ],
    //表单截止时间
    templateDeadlineTime:[
        { required: true, message: "请选择截止时间", trigger: 'change' }
    ],
})
// 表单提交
const save = async () => {
    // 获取表单数据
    const formData = {
        templateName: formdata.templateName,
        templateFrequency: formdata.templateFrequency,
        templateDescription: formdata.templateDescription,
        templatePushTime: formdata.templatePushTime,
        templateDeadlineTime: formdata.templateDeadlineTime,
        isTownApproval: formdata.isTownApproval,
        templateType: formdata.templateType,
        pushRanges: selectedEnterpriseIds.value,
        templeData: JSON.stringify(transformData(dynamicRows.value))
    };
    ruleFormRef.value.validate((valid) => {
        if (valid) {
            if(dynamicRows.value.length==0){
                ElMessage.error("请填写模板信息")
                return false;
            }
            if(selectedEnterpriseIds.value.length==0){
                ElMessage.error("请选择填报范围")
                return false;
            }
            const loading = proxy.$loading();//添加遮罩层
            if (isAdd.value === "add") {
                api.addSubmit(formData).then((res) => {
                    ElMessage.success(res.msg)
                    ceditModel.value = false
                    emit('refreshTable')
                }).catch((err) => {
                    ElMessage.error(err.message || err.toString())
                }).finally(() => {
                    loading.close();//关闭遮罩层
                })
            } else {
                api.editSubmit(Object.assign({}, formData,{templateNo: formdata.templateNo})).then((res) => {
                    ElMessage.success(res.msg)
                    ceditModel.value = false
                    emit('refreshTable')
                }).catch((err) => {
                    ElMessage.error(err.message || err.toString())
                }).finally(() => {
                    loading.close();//关闭遮罩层
                })
            }
        } 
    })
}

// 定义事件发射器-刷新列表
const emit = defineEmits(['refreshTable'])
// 暴露方法，父组件调用
defineExpose({
    showDialog,
})
</script>
<style lang="less">
.custom-dialog {
    margin-top: 60px !important;
}

.divBody {
    width: 930px;
    .dynamicRow {
        border-bottom: 1px solid #ebeef5;
        padding: 8px 0;
    }

    .dv {
        display: inline-block;
        width: 127px;
        text-align: center;
        margin: 3px 0;
    }

    .boxItem {
        display: inline-block;
    }

    .divItem {
        margin-left: 11px;
    }
}

.tableTpl {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed; // 确保列宽度设置生效

    th,
    td {
        border: 1px solid #ebeef5;
        padding: 8px;
        text-align: center;
        overflow: hidden; // 防止内容溢出
        word-break: break-all; // 允许在任意字符间断行
        box-sizing: border-box; // 确保padding不会增加总宽度

        input,
        select,
        el-button {
            max-width: 100%; // 限制最大宽度不超过单元格
            box-sizing: border-box;
        }

        input,
        select {
            width: 100%;
            padding: 6px 8px;
            border: 1px solid #dcdfe6;
            border-radius: 4px;
        }
    }

    th {
        background-color: #f5f7fa;
        color: #606266;
        font-weight: 500;
        white-space: nowrap;
    }
}

// 左侧列表样式
.left-list-container {
    border-radius: 4px;
    overflow: hidden;
    background-color: #fff;
    height: 221px;
    overflow-y: auto;
}

.left-list-item {
    margin: 5px;
    padding: 0px 5px;
    width: 163px;
    cursor: pointer;
    background-color: #f5f7fa;
    transition: background-color 0.2s;
    font-size: 14px;
    color: #606266;
    border: 1px solid #ebeef5;
    align-items: center;
    display: inline-block;

    &:last-child {
        border-bottom: none;
    }

    // hover 效果
    &:hover {
        background-color: #f5f7fa;
    }

    // 选中效果
    &.active {
        background-color: #ecf5ff;
        color: #409eff;
        font-weight: 500;
    }

    // 点击时的效果
    &:active {
        background-color: #d9ecff;
    }

    // checkbox 样式
    :deep(.el-checkbox) {
        width: 100%;
        margin-right: 0;

        .el-checkbox__label {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            white-space: nowrap;
            overflow: hidden;
        }
    }

    .item-name {
        align-items: center;
        margin-left: 5px;
        overflow: hidden;
    }

    .item-name-text {
        width: 92px;
        display: inline-block;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .item-count {
        color: #909399;
        font-size: 12px;
        white-space: nowrap;
        display: inline-block;
        width: 52px;
    }
}

// Element Plus 风格的滚动条样式
.scroll-container {

    // Webkit 浏览器（Chrome, Safari, Edge）
    &::-webkit-scrollbar {
        width: 8px;
        height: 8px;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
        border-radius: 4px;
    }

    &::-webkit-scrollbar-thumb {
        background: rgba(144, 147, 153, 0.3);
        border-radius: 4px;
        transition: background 0.3s;

        &:hover {
            background: rgba(144, 147, 153, 0.5);
        }
    }

    // 容器 hover 时滚动条更明显
    &:hover {
        &::-webkit-scrollbar-thumb {
            background: rgba(144, 147, 153, 0.5);
        }
    }

    // Firefox 浏览器
    scrollbar-width: thin;
    scrollbar-color: rgba(144, 147, 153, 0.3) transparent;
}

// 右侧子级列表容器：只允许纵向滚动，禁止横向滚动条
.right-child-container {
    min-height: 100px;
    overflow-x: hidden;
    padding: 0 5px;
    // 修正 el-row 默认的左右负边距，避免内容整体比容器宽
    :deep(.el-row) {
        margin-left: 0 !important;
        margin-right: 0 !important;
    }
}
</style>