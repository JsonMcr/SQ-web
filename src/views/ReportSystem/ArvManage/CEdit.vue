<template>
    <el-dialog v-model="ceditModel" append-to-body :title="'上报审批流'+(method == 'add' ? '新建' :method == 'edit'?'编辑':'查看')" width="500" top="30px" :close-on-click-modal="false">
        <el-divider style="margin: 0 0 20px 0;" />
        <el-form :model="formdata" ref="ruleFormRef" :rules="rules" label-width="85">
            <!-- 乡镇名称 -->
            <el-form-item label="乡镇名称" prop="townId">
                <el-select v-model="formdata.townId" :disabled="method == 'view'||method == 'edit'" @change="getCounty" filterable>
                    <el-option v-for="option in adminArr" :key="option.EnterpriseId" :label="option.EnterpriseName" :value="option.EnterpriseId"/>
                </el-select>
            </el-form-item>
            <fieldset>
                <legend>审批节点</legend>
                <!-- 乡镇审批 -->
                <el-form-item label="乡镇审批" prop="townList">
                    <el-select 
                        v-model="formdata.townList" 
                        clearable 
                        multiple 
                        filterable 
                        collapse-tags
                        collapse-tags-tooltip
                        :max-collapse-tags="2"
                        :disabled="method == 'view' || !formdata.townId"
                        @change="townListChange" 
                    >
                        <el-option v-for="option in xzArr" :key="option.BoId" :label="option.Name" :value="option.BoId" />
                    </el-select>
                </el-form-item>
                <!-- 县级审批 -->
                <el-form-item label="县级审批" prop="countyList">
                    <el-select 
                        v-model="formdata.countyList" 
                        clearable 
                        filterable 
                        multiple 
                        collapse-tags
                        collapse-tags-tooltip
                        :disabled="method == 'view'"
                        :max-collapse-tags="2"
                        @change="countyListChange" 
                    >
                        <el-option v-for="option in xjArr" :key="option.BoId" :label="option.Name" :value="option.BoId" />
                    </el-select>
                </el-form-item>
            </fieldset>
            <fieldset>
                <legend>上报流程</legend>
                <el-steps :active="4">
                    <el-step title="企业/村上报" description="" />
                    <el-step title="乡镇审批" :description="stepsXZ" />
                    <el-step title="县级审批" :description="stepsXJ" />
                    <el-step title="县级归档" description="" />
                </el-steps>
            </fieldset>
        </el-form>
        <template #footer>
            <span class="dialog-footer">
                <el-button @click="ceditModel = false">取消</el-button>
                <el-button type="primary" @click="save" v-if="method != 'view'">保存</el-button>
            </span>
        </template>
    </el-dialog>
</template>

<script setup>
import api from '@/api/ReportSystem/ArvManage/arvManage.js'
import apiCom from '@/api/Common/index.js'
import { ElMessage } from 'element-plus'

const formdata = reactive({
        townId: "",
        townList: [],
        countyList: [],
})
const ceditModel = ref(false)
const method = ref("")
const adminArr = ref([])// 区域下拉列表
const xzArr = ref([])// 乡镇审批人下拉列表
const xjArr = ref([])// 县级审批人下拉列表
const areaidRef = ref("")// 区域id
const ruleFormRef = ref(null)
const stepsXZ = ref()
const stepsXJ = ref()
const { proxy } = getCurrentInstance();

// 打开弹框
const showDialog = async (type, rowData,areaid) => {
    ceditModel.value = true 
    method.value = type
    // 区域id
    areaidRef.value = areaid
    const loading = proxy.$loading();//添加遮罩层
    // 获取区域下拉列表
    await apiCom.getUnitParent({orderby:"CreatedDate desc"}).then((res)=>{
        adminArr.value = res.data.value.filter(item => item.EnterpriseName !== "企业" && item.EnterpriseName !== "农牧局" && item.EnterpriseName !== "农牧局（新）");
    })
    // 县级审批下拉
    await api.getPersonXJ().then((res) => {
        xjArr.value = res.value
    })

    if (type === "edit" || type === "view") {// 编辑
        await api.editInfo('TownId='+rowData.townId).then(async (res)=>{
            // 数据适配
            const arr1 = res[0].townList.map(item => item.userId)
            const arr2 = res[0].countyList.map(item => item.userId)
            //乡镇下拉列表
            await getCounty(res[0].townId)
            townListChange(arr1)
            countyListChange(arr2)
            Object.assign(formdata,{
                townId:res[0].townId,
                townList:arr1,
                countyList:arr2
            })
        }).finally(() => {
            loading.close();//关闭遮罩层
        })
    }else if (type === "add"){// 新增
        loading.close();//关闭遮罩层
    }
}

// 乡镇名称下拉列表
const getCounty = async(value) => {
    formdata.townList = []
    await api.getPersonXZ(value).then((res) => {
        xzArr.value = res.value
    })
}
// 乡镇审批切换事件
const townListChange = (value) => {
    const selectArr = [];
    value.forEach((BoId) => {
        xzArr.value.find((p) => {
            if (p.BoId == BoId) {
                selectArr.push(p.Name);
            }
        });
    });
    stepsXZ.value = selectArr.join("\n")
}
// 县级审批切换事件
const countyListChange = (value) => {
    const selectArr = [];
    value.forEach((BoId) => {
        xjArr.value.find((p) => {
            if (p.BoId == BoId) {
                selectArr.push(p.Name);
            }
        });
    });
    stepsXJ.value = selectArr.join("\n")
}

// 表单校验
const rules = reactive({
   // 乡镇名称
    townId:[
        { required: true, message: "乡镇名称不能为空", trigger: 'blur' },
    ],
    // 乡镇审批
    townList:[
        { required: true, message: "乡镇审批不能为空", trigger: 'blur' },
    ],
    // 县级审批
    countyList:[
        { required: true, message: "县级审批不能为空", trigger: 'blur' },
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
                    emit('refreshTable',areaidRef.value)//重载表格
                    ElMessage.success(res.msg)
                }).catch((err) => {
                    ElMessage.error(err.message || err.toString())
                }).finally(() => {
                    loading.close()
                })
            } else {
                api.editSubmit(formdata).then((res) => {
                    ceditModel.value = false //关闭弹框
                    emit('refreshTable',areaidRef.value)//重载表格
                    ElMessage.success(res.msg)
                }).catch((err) => {
                    ElMessage.error(err.message || err.toString())
                }).finally(() => {
                    loading.close()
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
<style scoped>
/* 上报了流程样式 */
:deep(.el-step__description) {
    white-space: pre-wrap;
}
</style>