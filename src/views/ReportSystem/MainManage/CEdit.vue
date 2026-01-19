<template>
    <el-dialog v-model="ceditModel" append-to-body :title="'主体'+(method == 'add' ? '新建' : method == 'desc' ? '详情' : '编辑')" width="500" :close-on-click-modal="false">
        <el-divider style="margin: 0 0 20px 0;" />
        <el-form :model="formdata" ref="ruleFormRef" :rules="rules" label-width="95">
            <!-- 主体名称 -->
            <el-form-item label="主体名称" prop="enterpriseName">
                <el-input v-model="formdata.enterpriseName" :disabled="method == 'desc'"/>
            </el-form-item>
            <!-- 主体类型 -->
            <el-form-item label="主体类型" prop="enterpriseType">
                <el-radio-group v-model="formdata.enterpriseType" :disabled="method == 'desc'">
                    <el-radio value="202511180004">乡镇</el-radio>
                    <el-radio value="202511180003">企业</el-radio>
                </el-radio-group>
            </el-form-item>
            <!-- 行政归属 -->
            <el-form-item label="行政归属" prop="pid">
                <el-select v-model="formdata.pid" clearable :disabled="method == 'desc'" filterable>
                    <el-option v-for="option in pidArr" :key="option.EnterpriseId" :label="option.EnterpriseName" :value="option.EnterpriseId" />
                </el-select>
            </el-form-item>
            <el-form-item label="地址" prop="address">
                <el-cascader 
                    v-model="formdata.address" 
                    :props="{lazy: true,lazyLoad: loadAddrData,checkStrictly: true}" 
                    :show-all-levels="false"
                    style="width: 378px;"
                    :disabled="method == 'desc'"
                />
            </el-form-item>
            <!-- 详细地址 -->
            <el-form-item label="详细地址" prop="addressDetail">
                <el-input v-model="formdata.addressDetail" :disabled="method == 'desc'"/>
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
import api from '@/api/ReportSystem/MainManage/mainManage.js'
import apiCom from '@/api/Common/index.js'
import { ElMessage } from 'element-plus'
const formdata = reactive({
    enterpriseId: "",
    enterpriseName: "",
    enterpriseType: "202511180004",
    address: [],
    addressDetail: "",
    pid: "",
})
const ceditModel = ref(false)//弹框变量
const method = ref()// 新建编辑变量
const ruleFormRef = ref(null)// 表单校验实例
const personArr = ref([]) //负责人下拉列表
const pidArr = ref([]) //主体归属下拉列表
const { proxy } = getCurrentInstance();

// 打开弹框
const showDialog = async (type, rowData) => {
    ceditModel.value = true
    method.value = type
    const loading = proxy.$loading();//添加遮罩层
    // 主体归属下拉列表
    await apiCom.getUnitParent({orderby:"ModifiedDate desc"}).then((res)=>{
        pidArr.value = res.data.value.filter(item => item.EnterpriseName !== "企业");
    })
    // 负责人和创建人下拉列表
    await api.getPerson().then((res) => {
        personArr.value = res.value || []
    })

    if (type == "desc" || type == "edit") {
        api.editInfo(`EnterpriseId=${rowData.enterpriseId}`).then((res)=>{
            Object.assign(formdata, res.data)
        }).finally(() => {
            loading.close();//关闭遮罩层
        })
    }else{
        loading.close();//关闭遮罩层
    }
}
// 懒加载区域列表
const loadAddrData = (node, resolve) => {
    if (node.level === 0) {
        // 加载省级数据
        api.getAddrList(1990).then((res) => {
            const data = res.value ? res.value.map(item => ({
                value: String(item.AreaId),
                label: item.AreaName,
                leaf: false
            })) : [];
            resolve(data);
        });
    } else {
        // 加载下级数据
        api.getAddrList(node.data.value).then((res) => {
            const data = res.value ? res.value.map(item => ({
                value: String(item.AreaId),
                label: item.AreaName,
                leaf: node.level >= 1 // 显示2级
            })) : [];
            resolve(data);
        });
    }
};

// 表单校验
const rules = reactive({
   // 主体名称
    enterpriseName:[
        { required: true, message: "主体名称不能为空", trigger: 'blur' },
    ],
    // 主体类型
    pid:[
        { required: true, message: "主体归属不能为空", trigger: 'blur' },
    ],
    // 地址
    address:[
        { required: true, message: "请选择地址", trigger: 'change' },
    ],
})
// 表单提交
const save = () => {
    ruleFormRef.value.validate((valid, fields) => {
        if (valid) {
            const loading = proxy.$loading();//添加遮罩层
            if (method.value === "add") {
                api.addSubmit(formdata).then((res) => {
                    ceditModel.value = false //关闭弹框
                    emit('refreshTable')//重载表格
                    ElMessage.success("新建成功")
                }).finally(() => {
                    loading.close();//关闭遮罩层
                });
            } else {
                const editData = {
                    enterpriseName:formdata.enterpriseName,
                    enterpriseType: formdata.enterpriseType,
                    address: formdata.address,
                    addressDetail: formdata.addressDetail,
                    enterpriseId: formdata.enterpriseId,
                    pid: formdata.pid,
                }
                api.editSubmit(editData).then(() => {
                    ceditModel.value = false //关闭弹框
                    emit('refreshTable')//重载表格
                    ElMessage.success('编辑成功')
                }).finally(() => {
                    loading.close();//关闭遮罩层
                });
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
<style lang="less" scoped></style>