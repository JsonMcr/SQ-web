<template>
    <el-dialog v-model="ceditModel" :title="'基地'+(method == 'add' ? '新建' : method == 'desc' ? '查看' : '编辑')" width="500" :close-on-click-modal="false">
        <el-divider style="margin: 0 0 20px 0;" />
        <el-form :model="formdata" ref="ruleFormRef" :rules="rules" label-width="123">
            <!-- 基地名称 -->
            <el-form-item label="基地名称" prop="farmName">
                <el-input v-model="formdata.farmName" :disabled="method == 'desc'"/>
            </el-form-item>
            <!-- 基地负责人名称 -->
            <el-form-item label="基地负责人名称" prop="personId">
                <el-select v-model="formdata.personId" clearable :disabled="method == 'desc'" @change="selectChange" filterable>
                    <el-option v-for="option in personArr" :key="option.UserId" :label="option.Name" :value="option.UserId" />
                </el-select>
            </el-form-item>
            <!-- 基地联系电话 -->
            <el-form-item label="基地联系电话" prop="phone">
                <el-input v-model="formdata.phone" disabled/>
            </el-form-item>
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
import api from '@/api/PastureSystem/Base/index.js'
import { ElMessage } from 'element-plus'

const formdata = reactive({
    farmName: "",
    personId: "",
    phone: "",
})
const ceditModel = ref(false)
const method = ref("")
const personArr = ref([])
const ruleFormRef = ref(null)

const { proxy } = getCurrentInstance();

// 打开弹框
const showDialog = async (type, rowData) => {
    ceditModel.value = true 
    method.value = type
    if (type === "desc" || type === "edit") {// 详情和编辑回显
        const loading = proxy.$loading();
        // 负责人和创建人下拉列表
        await api.getPerson().then((res) => {
            personArr.value = res.value || []
        })
        // 回显
        await api.editInfo('farmNo='+rowData.farmNo).then((res)=>{
            Object.assign(formdata, res.data)
        }).finally(() => {
            loading.close();
        })
    }else if(type === "add"){// 新建
        // 负责人和创建人下拉列表
        await api.getPerson().then((res) => {
            personArr.value = res.value || []
        })
    }
}
// 负责人选择变化事件
const selectChange = (value) => {
    const selectedPerson = personArr.value.find(person => person.UserId === value)
    if (selectedPerson && selectedPerson.MobilePhone) {
        formdata.phone = selectedPerson.MobilePhone
    }
}

// 表单校验
const rules = reactive({
   // 主体名称
    farmName:[
        { required: true, message: "主体名称不能为空", trigger: 'blur' },
    ],
    // 负责人名称
    personId:[
        { required: true, message: "负责人名称不能为空", trigger: 'blur' },
    ],
})
// 表单提交
const save = () => {
    ruleFormRef.value.validate((valid, fields) => {
        if (valid) {
            if (method.value === "add") {
                api.addSubmit(formdata).then((res) => {
                    console.log(res)
                    if (res.code == 0) {
                        ceditModel.value = false //关闭弹框
                        emit('refreshTable')//重载表格
                        ElMessage.success("新建成功")
                    }
                })
            } else {
                api.editSubmit(formdata).then(() => {
                    ceditModel.value = false //关闭弹框
                    emit('refreshTable')//重载表格
                    ElMessage.success('编辑成功')
                })
            }
        } else {
            console.log(fields)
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
