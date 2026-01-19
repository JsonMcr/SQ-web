<template>
    <el-dialog v-model="ceditModel" append-to-body :title="titleTxt" width="400" :close-on-click-modal="false">
        <el-divider style="margin: 0 0 20px 0;" />
        <el-form :model="formdata" ref="ruleFormRef" :rules="rules" label-width="90" >
            <!-- 名称 -->
            <el-form-item label="名称" prop="name">
                <el-input v-model="formdata.name" :disabled="methodType == 'view'"/>
            </el-form-item>
            <el-form-item label="所在地区" prop="address">
                <el-select v-model="formdata.address" filterable :disabled="methodType == 'view'">
                    <el-option v-for="option in addrData" :key="option.AreaId" :label="option.AreaName" :value="option.AreaId" />
                </el-select>
            </el-form-item>
        </el-form>
        <el-divider style="margin: 0;" />
        <template #footer>
            <span class="dialog-footer">
                <el-button @click="ceditModel = false">取消</el-button>
                <el-button type="primary" @click="onSubmit" v-if="methodType != 'view'">保存</el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup>
import api from '@/api/ReportSystem/LevelManage/index.js'
import { ElMessage } from 'element-plus'

const formdata = reactive({
    name: '',
    address: '',
    pid: '',
    enterpriseID: '',
    addressText: '', 
    oldName:""
})
const { proxy } = getCurrentInstance();// 获取当前实例
const ruleFormRef = ref(null)// 表单校验实例
const ceditModel = ref(false)//弹框变量
const titleTxt = ref("")// 标题
const methodType = ref("")// 方法类型
const isNm = ref(false)// 是否是农牧局
const editData = ref({})// 编辑数据
const addrData = ref([])// 区域列表

// 打开弹框
const showDialog = async (type, rowData,nmParam) => {
    ceditModel.value = true
    const loading = proxy.$loading();//添加遮罩层
    titleTxt.value = type === "add" ? "新建单位" : type === "view" ? "查看单位" : "编辑单位"
    methodType.value = type
    isNm.value = nmParam
    // 区域列表
    await api.getAddrList({AreaId:1990}).then((res) => {
        addrData.value = res.data.value
    })

    if(type === "edit" || type === "view"){// 编辑回显
        api.tableList({enterpriseId:rowData.enterpriseId}).then((res) => {
            console.log(res.data.data.items[0])
            editData.value = res.data.data.items[0]
            Object.assign(formdata,{
                name: res.data.data.items[0].enterpriseFullName,
                oldName: res.data.data.items[0].enterpriseFullName,
                address: res.data.data.items[0].finallyAreaId,
                addressText: res.data.data.items[0].address,
                pid: res.data.data.items[0].pid,
                enterpriseID: res.data.data.items[0].enterpriseId,
            })
        }).finally(() => {
            loading.close();//关闭遮罩层
        })
    }else if(type === "add"){// 新增
        loading.close();//关闭遮罩层
    }
}

// 表单校验
const rules=reactive({
    // 单位名称
    name:[
        { required: true, message: "企业名称不能为空", trigger: 'blur' },
    ],
    // 地址
    address:[   
        { required: true, message: "请选择所在地区", trigger: 'change' }
    ]
})

// 提交表单
const onSubmit = () => {
    ruleFormRef.value.validate((valid) => {
        // 根据address（AreaId）获取对应的中文名称
        const selectedArea = addrData.value.find(item => item.AreaId === formdata.address)
        const addressName = selectedArea ? selectedArea.AreaName : formdata.addressText
        const data={
            name: formdata.name,
            address: addressName,  // 使用获取到的中文地址
            cCoordinateAddr: addressName,  // 使用获取到的中文地址
            pid: formdata.pid,
            oldName: formdata.oldName,
            enterpriseID: formdata.enterpriseID,
            isNongmuju:isNm.value
        }
        if (valid) {
            const loading = proxy.$loading();//添加遮罩层
            if(methodType.value=="add"){
                api.addSecondUnit(data).then((res) => {
                    ElMessage.success(res.data.msg)
                    ceditModel.value = false //关闭弹框
                    emit('refreshTable')//重载表格
                }).catch((err) => {
                    ElMessage.error(err.message || err.toString())
                }).finally(() => {
                    loading.close();//关闭遮罩层
                });
            }else if(methodType.value=="edit"){
                api.editSubmit(Object.assign({},data,{EnterpriseID:formdata.enterpriseID})).then((res) => {
                    ceditModel.value = false //关闭弹框
                    emit('refreshTable')//重载表格
                    ElMessage.success('编辑成功')
                }).catch((err) => {
                     ElMessage.error(err.message || err.toString())
                }).finally(() => {
                    loading.close();//关闭遮罩层
                });
            }
            
        } 
    });
};
// 定义emit事件
const emit = defineEmits(['refreshTable'])
// 暴露方法，父组件调用
defineExpose({
    showDialog,
})
</script>
<style lang="less" scoped></style>