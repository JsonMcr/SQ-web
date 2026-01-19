<template>
    <el-dialog v-model="ceditModel" append-to-body :title="'用户填报'+(method=='add' ? '新建':method=='desc'?'详情': '编辑')" width="500" :close-on-click-modal="false">
        <el-divider style="margin: 0 0 20px 0;" />
        <el-form :model="formdata" ref="ruleFormRef" :rules="rules" label-width="90" >
            <!-- 名称 -->
            <el-form-item label="用户名称" prop="name">
                <el-input v-model="formdata.name" :disabled="method === 'desc'"/>
            </el-form-item>
            <!-- 手机号 -->
            <el-form-item label="手机号" prop="phone">
                <el-input v-model="formdata.phone" :disabled="method === 'desc'||method === 'edit'" />
            </el-form-item>
            <!-- 下拉框 -->
             <el-form-item label="数据范围" prop="enterpriseIds">
                <el-select 
                    v-model="formdata.enterpriseIds" 
                    clearable 
                    multiple
                    collapse-tags-tooltip
                    collapse-tags
                    :max-collapse-tags="2"
                    :disabled="method === 'desc'"
                >
                    <el-option 
                    v-for="option in arrList" 
                    :key="option.enterpriseId" 
                    :label="option.enterpriseName" 
                    :value="option.enterpriseId" />
                </el-select>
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
import api from '@/api/PastureSystem/UserManage/userManage.js'
import { ElMessage } from 'element-plus'
const formdata=reactive({
    name:"",
    phone:"",
    enterpriseIds:[],
})
const ceditModel = ref(false)//弹框变量
const method = ref()// 新建编辑变量
const ruleFormRef = ref(null)// 表单校验实例
const groupRef = ref("")// 分组id
// 定义事件发射器-刷新列表
const emit = defineEmits(['refreshTable'])
const arrList = ref([]) //单位下拉列表
const { proxy } = getCurrentInstance();

// 打开弹框
const showDialog = (type, rowData) => {
    ceditModel.value = true
    method.value = type
    const loading = proxy.$loading();//添加遮罩层
    // 获取当前页面URL的参数
    const urlParams = new URLSearchParams(window.location.search);
    const groupId = urlParams.get('groupId');
    groupRef.value = groupId
    // 获取单位下拉列表
    api.selectList().then((res) => {
        arrList.value = res.data.list
    })
    if (type === "add") {// 新增
        loading.close()//关闭遮罩层
    } else if(type === "desc"){// 详情
        api.tableList(`LoginName=${rowData.LoginName}`).then((res) => {
            Object.assign(formdata,{
                name:res.value[0].Name,
                phone:res.value[0].MobilePhone,
                enterpriseIds:res.value[0].EnterpriseItems
            })
        }).finally(() => {
            loading.close()
        })
    } else {//编辑回显
        api.tableList(`LoginName=${rowData.LoginName}`).then((res) => {
            Object.assign(formdata,{
                name:res.value[0].Name,
                phone:res.value[0].MobilePhone,
                addr:res.value[0].Addr,
                UserId:res.value[0].UserId,
                enterpriseIds:res.value[0].EnterpriseItems
            })
        }).finally(() => {
            loading.close()
        })
    }
}
// 表单校验
const rules=reactive({
    // 用户名称
    name:[
        { required: true, message: "用户名称不能为空", trigger: 'blur' },
        // { pattern: /^[\u4e00-\u9fa5]{1,5}$/, message: "名称需要输入5个中文字符", trigger: 'blur' }
    ],
    // 手机号
    phone:[
        { required: true, message: "手机号不能为空", trigger: 'blur' },
        { pattern: /^1[3-9]\d{9}$/, message: "请输入正确的手机号格式", trigger: 'blur' }
    ],
    // 数据范围
    enterpriseIds:[
        { required: true, message: "请选择数据范围", trigger: 'change' },
    ],
})
// 表单提交
const save = () => {
    ruleFormRef.value.validate((valid,fields)=>{
        if(valid){
            const loading = proxy.$loading();//添加遮罩层
            if (method.value === "add") {
                api.addSubmit(Object.assign({},formdata,{EnterpriseId:groupRef.value==0?"":groupRef.value})).then((res) => {
                    ceditModel.value = false //关闭弹框
                    emit('refreshTable')//重载表格
                    ElMessage.success(`新增成功，${res.msg}`)
                }).catch((err) => {
                    ElMessage.error(err.msg || err.toString())
                }).finally(() => {
                    loading.close();//关闭遮罩层
                })
            } else {
                api.editSubmit(Object.assign({},formdata,{EnterpriseId:groupRef.value==0?"":groupRef.value})).then((res) => {
                    ceditModel.value = false //关闭弹框
                    emit('refreshTable')//重载表格
                    ElMessage.success(`编辑成功，${res.msg}`)
                }).catch((err) => {
                    ElMessage.error(err.msg || err.toString())
                }).finally(() => {
                    loading.close();//关闭遮罩层
                })
            }
        }else{
            console.log(fields)
        }
    })
    
}
// 暴露方法，父组件调用
defineExpose({
    showDialog,
})
</script>
<style lang="less" scoped></style>