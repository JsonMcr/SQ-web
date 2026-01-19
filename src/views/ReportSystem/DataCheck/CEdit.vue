<template>
    <el-dialog v-model="ceditModel" append-to-body :title="'数据校对与发布' + (method == 'edit' ? '编辑' : '查看')" width="500" :close-on-click-modal="false" top="30px">
        <el-divider style="margin: 0 0 20px 0;" />
        <el-form :model="formdata" ref="ruleFormRef" label-width="100">
            <fieldset>
                <legend>基本信息</legend>
                <!-- 填报标题 -->
                <el-form-item label="填报标题" prop="templateName">
                    <el-input v-model="formdata.templateName" disabled />
                </el-form-item>
                <!-- 上报表单编号 -->
                <el-form-item label="上报表单编号" prop="formNo">
                    <el-input v-model="formdata.formNo" disabled />
                </el-form-item>
                <!-- 上报用户名称 -->
                <el-form-item label="上报用户名称" prop="createdBy">
                    <el-select v-model="formdata.createdBy" clearable disabled>
                        <el-option v-for="option in personArr" :key="option.UserId" :label="option.Name"
                            :value="option.UserId" />
                    </el-select>
                </el-form-item>
                <!-- 归属主体 -->
                <el-form-item label="归属主体" prop="enterpriseName">
                    <el-input v-model="formdata.enterpriseName" disabled />
                </el-form-item>
                <!-- 用户类型 -->
                <el-form-item label="用户类型" prop="templateType">
                    <el-select v-model="formdata.templateType" clearable disabled>
                        <el-option label="乡镇" value="3" />
                        <el-option label="企业" value="2" />
                    </el-select>
                </el-form-item>
                <!-- 填报时间截至时间 -->
                <el-form-item label="填报截至时间" prop="templateDeadlineTime">
                    <el-input v-model="formdata.templateDeadlineTime" disabled />
                </el-form-item>
                <!-- 新建时间 -->
                <el-form-item label="新建时间" prop="createdTime" v-if="method == 'desc'">
                    <el-input v-model="formdata.createdTime" disabled />
                </el-form-item>
            </fieldset>
            <fieldset style="max-height: 300px; overflow: auto;">
                <legend>填报信息</legend>
                <div v-for="item in infoArr">
                    <el-divider content-position="left">{{ item.title }}</el-divider>
                    <div v-for="(subItem,index) in item.rows">
                        <h4>{{subItem.sub_title}}</h4>
                        <div v-for="list in subItem.rows" style="margin-bottom: 10px;">
                            <!-- 输入框 -->
                            <div v-if="list.component == 'input'">
                                <span style="margin-right: 5px; width: 100px; display: inline-block;">{{ list.label }}</span>
                                <input :name="list.field" v-model="formIssue[list.field]" @input="updateFormIssue(list.field, $event.target.value)" style="width: 150px;" :disabled="method == 'desc'"/>
                                <span>{{ list.unit }}</span>
                            </div>
                            <!-- 单选框 -->
                            <div v-if="list.component == 'radio'">
                                <span style="margin-right: 5px; width: 100px; display: inline-block;">{{ list.label }}</span>
                                <div v-for="sub in list.componentParams.split(',')" style="display: inline-block;margin-right: 7px;">
                                    <input type="radio" :name="list.field" :value="sub" v-model="formIssue[list.field]" @change="updateFormIssue(list.field, sub)" :disabled="method == 'desc'"/>
                                    <label>{{ sub }}</label>
                                </div>
                                <span>{{ list.unit }}</span>
                            </div>
                            <!-- 多选框 -->
                            <div v-if="list.component == 'checkbox'">
                                <span style="margin-right: 5px; width: 100px; display: inline-block;">{{ list.label }}</span>
                                <div v-for="sub in list.componentParams.split(',')" style="display: inline-block;margin-right: 7px;">
                                    <input type="checkbox" :name="list.field" :value="sub" :checked="getCheckboxChecked(list.field, sub)" @change="handleCheckboxChange(list.field, sub, $event.target.checked)" :disabled="method == 'desc'"/>
                                    <label>{{ sub }}</label>
                                </div>
                                <span>{{ list.unit }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </fieldset>
        </el-form>
        <el-divider style="margin: 0;" />
        <template #footer>
            <span class="dialog-footer">
                <el-button @click="ceditModel = false">取消</el-button>
                <el-button type="primary" @click="save" v-if="method != 'desc'">保存</el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup>
import api from '@/api/ReportSystem/DataCheck/dataCheck.js'
import {dayjs} from 'element-plus';
import { ElMessage } from 'element-plus'

const formdata = reactive({
    templateName: "",
    formNo: "",
    createdBy: "",
    enterpriseName: "",
    templateType: "",
    templateDeadlineTime: "",
    createdTime: "",
})
const ceditModel = ref(false)//弹框变量
const method = ref()// 新建编辑变量
const ruleFormRef = ref(null)// 表单校验实例
const personArr = ref([]) //负责人下拉列表
const infoArr = ref([]) // 回显信息
const formIssue = ref({}) // 表单校验信息 - 改为对象而不是数组
const { proxy } = getCurrentInstance();

// 打开弹框
const showDialog = async (type, rowData) => {
    ceditModel.value = true
    const loading = proxy.$loading();//添加遮罩层
    method.value = type
    // 获取上报用户下拉列表
    api.getUserSlc().then((res) => {
        personArr.value = res.value || []
    })
    // 回显信息
    if (type === "edit") {// 编辑
        api.infoMsg(`formNo=${rowData.formNo}`).then((res) => {
            Object.assign(formdata, res.data.list,{
                templateDeadlineTime: dayjs(rowData.templateDeadlineTime).format('YYYY-MM-DD')
            })
            formIssue.value = JSON.parse(res.data.list.formDataIssue) || {}
            infoArr.value = JSON.parse(res.data.list.templeData)
        }).finally(() => {
            loading.close()
        })
    } else if (type === "desc") {// 详情
        api.infoMsg(`formNo=${rowData.formNo}`).then((res) => {
            Object.assign(formdata, res.data.list,{
                templateDeadlineTime: dayjs(res.data.list.templateDeadlineTime).format('YYYY-MM-DD'),  
                createdTime:  dayjs(res.data.list.createdTime).format('YYYY-MM-DD HH:mm:ss')
            })
            formIssue.value = JSON.parse(res.data.list.formDataIssue) || {}
            infoArr.value = JSON.parse(res.data.list.templeData)
        }).finally(() => {
            loading.close()
        })
    }
}

// 更新表单数据
const updateFormIssue = (field, value) => {
    formIssue.value[field] = value
}
// 获取多选框是否选中状态
const getCheckboxChecked = (field, value) => {
    if (!formIssue.value[field]) return false
    
    // 如果是字符串，分割成数组
    const values = typeof formIssue.value[field] === 'string' 
        ? formIssue.value[field].split(',') 
        : formIssue.value[field]
    
    return values.includes(value)
}
// 处理多选框变化
const handleCheckboxChange = (field, value, isChecked) => {
    // 确保formIssue[field]是数组
    if (!formIssue.value[field]) {
        formIssue.value[field] = []
    } else if (typeof formIssue.value[field] === 'string') {
        // 如果是字符串，先转换为数组
        formIssue.value[field] = formIssue.value[field] ? formIssue.value[field].split(',') : []
    }
    
    if (isChecked) {
        if (!formIssue.value[field].includes(value)) {
            formIssue.value[field].push(value)
        }
    } else {
        const index = formIssue.value[field].indexOf(value)
        if (index > -1) {
            formIssue.value[field].splice(index, 1)
        }
    }
    
    // 将数组转换为逗号分隔的字符串
    formIssue.value[field] = formIssue.value[field].join(',')
}

// 表单提交
const save = () => {
    const loading = proxy.$loading();//添加遮罩层
    // 收集所有表单数据
    const formDataIssue = {}
    // 遍历所有表单项，收集数据
    infoArr.value.forEach(item => {
        item.rows.forEach(subItem => {
            subItem.rows.forEach(list => {
                const field = list.field
                if (formIssue.value[field] !== undefined) {
                    formDataIssue[field] = formIssue.value[field]
                }
            })
        })
    })
    // 如果需要重新组合数据，可以在这里进行
    const submitData = {
        ...formdata,
        formDataIssue:JSON.stringify(formDataIssue),
        templateData: JSON.stringify(infoArr.value)
    }
    api.editSubmit(submitData).then(() => {
        ceditModel.value = false //关闭弹框
        emit('refreshTable')//重载表格
        ElMessage.success('编辑成功')
    }).catch((err) => {
        ElMessage.error(err.message || err.toString())
    }).finally(() => {
        loading.close()
    })
}
// 定义事件发射器-刷新列表
const emit = defineEmits(['refreshTable'])
// 暴露方法，父组件调用
defineExpose({
    showDialog,
})
</script>
<style lang="less" scoped></style>