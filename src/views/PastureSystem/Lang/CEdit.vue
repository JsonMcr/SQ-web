<template>
    <el-dialog v-model="ceditModel" append-to-body :title="titleTxt" width="400" :close-on-click-modal="false">
        <el-divider style="margin: 0 0 20px 0;" />
      
        <el-divider style="margin: 0;" />
        <template #footer>
            <span class="dialog-footer">
                <el-button @click="ceditModel = false">取消</el-button>
                <el-button type="primary" @click="onSubmit" v-if="method != 'view'">保存</el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup>
import api from '@/api/PastureSystem/Lang/index.js'
import { ElMessage } from 'element-plus'

const { proxy } = getCurrentInstance();// 获取当前实例
const ceditModel = ref(false)//弹框变量
const titleTxt = ref("")// 标题
const method = ref("")// 方法类型

// 打开弹框
const showDialog = async (type, rowData) => {
    ceditModel.value = true
    const loading = proxy.$loading();//添加遮罩层
    titleTxt.value = type == "add" ? "新建地块" : type === "view" ? "查看地块" : "编辑地块";
    method.value = type;
    if(type === "edit" || type === "view"){
        // 编辑回显
        api.tableList().then((res) => {
            
        }).finally(() => {
            loading.close();
        })
    }else if(type === "add"){// 新增
        loading.close();
    }
}


// 提交表单
const onSubmit = () => {
    ruleFormRef.value.validate((valid) => {
        if (valid) {
            const loading = proxy.$loading();//添加遮罩层
            if(method.value=="add"){
                api.addSecondUnit(formdata).then((res) => {
                    ElMessage.success(res.data.msg)
                    ceditModel.value = false //关闭弹框
                    emit('refreshTable')//重载表格
                }).catch((err) => {
                    ElMessage.error(err.message || err.toString())
                }).finally(() => {
                    loading.close();//关闭遮罩层
                });
            }else if(method.value=="edit"){
                api.editSubmit(Object.assign({},formdata,{EnterpriseID:formdata.enterpriseID})).then((res) => {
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