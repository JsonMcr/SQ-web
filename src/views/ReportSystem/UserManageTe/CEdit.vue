<template>
    <el-dialog v-model="ceditModel" append-to-body :title="method=='add' ? '新建用户':method=='desc'?'用户查看': '编辑用户'" width="500" :close-on-click-modal="false">
        <el-divider style="margin: 0 0 20px 0;" />
        <el-form :model="formdata" ref="ruleFormRef" :rules="rules" label-width="90" >
            <!-- 用户名称 -->
            <el-form-item label="用户名称" prop="Name">
                <el-input v-model="formdata.Name" :disabled="method === 'desc'"/>
            </el-form-item>
            <!-- 手机号 -->
            <el-form-item label="手机号" prop="Phone">
                <el-input v-model="formdata.Phone" :disabled="method === 'desc'||method === 'edit'" />
            </el-form-item>
            <!-- 企业名称/单位名称 -->
            <el-form-item label="选择单位" prop="UnitId1">
                <el-select v-model="formdata.UnitId1" :disabled="method === 'desc'" style="width: 185px;" filterable @change="handleUnitId1Change">
                    <el-option v-for="option in optionParent" :key="option.EnterpriseId" :label="option.EnterpriseName" :value="option.EnterpriseId" />
                </el-select>
                &nbsp;&nbsp;
                <el-select v-model="formdata.UnitId2" :disabled="method === 'desc'" style="width: 185px;" filterable clearable>
                    <el-option v-for="option in optionChild" :key="option.EnterpriseId" :label="option.EnterpriseName" :value="option.EnterpriseId" :disabled="option.EnterpriseId=='2510281440550000076'"/>
                </el-select>
            </el-form-item>
            <!-- 负责填报 -->
            <el-form-item label="负责填报" prop="IsResponsibleForFilling" v-if="method != 'desc'">
                <el-checkbox v-model="formdata.IsResponsibleForFilling" :disabled="method === 'desc'">（勾选后，该用户将参与所在乡镇的表单填报或者审核）</el-checkbox>
            </el-form-item>
            <!-- 地址 -->
            <!-- <el-form-item label="地址" prop="AddressId">
                <el-cascader 
                    v-model="formdata.AddressId" 
                    :props="{lazy: true,lazyLoad: loadAddrData,checkStrictly: true}" 
                    :disabled="method === 'desc'" 
                    style="width: 378px;"
                />
            </el-form-item> -->
            <!-- 详细地址 -->
            <el-form-item label="地址" prop="DetailedAddress">
                <el-input v-model="formdata.DetailedAddress" :disabled="method === 'desc'"/>
            </el-form-item>
            <!-- 创建人 -->
             <el-form-item label="创建人" prop="CreatUser" v-if="method == 'desc'">
                <el-input v-model="formdata.CreatUser" :disabled="method === 'desc'"/>
            </el-form-item>
            <!-- 创建时间 -->
            <el-form-item label="创建时间" prop="CreatedTime" v-if="method == 'desc'">
                <el-input v-model="formdata.CreatedTime" :disabled="method === 'desc'"/>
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
import api from '@/api/ReportSystem/UserManageTe/userManageTe.js'
import apiCom from '@/api/Common/index.js'
import {dayjs} from 'element-plus';
import { ElMessage } from 'element-plus'
import { getCurrentInstance } from 'vue'
// 获取当前组件实例，使用全局注册的 $loading 服务
const { proxy } = getCurrentInstance();
const formdata=reactive({
    Name:"",
    Phone:"",
    UnitId1:"",
    UnitId2:"",
    IsResponsibleForFilling: false,
    // AddressId:[],
    DetailedAddress:"",
})
const ceditModel = ref(false)//弹框变量
const method = ref()// 新建编辑变量
const ruleFormRef = ref(null)// 表单校验实例
const optionParent = ref([])
const optionChild = ref([])

// 懒加载区域列表
const loadAddrData = (node, resolve) => {
    if (node.level === 0) {
        // 加载省级数据
        api.getAddrList(1990).then((res) => {
            const data = res.value ? res.value.map(item => ({
                value: item.AreaId,
                label: item.AreaName,
                leaf: false
            })) : [];
            resolve(data);
        });
    } else {
        // 加载下级数据
        api.getAddrList(node.data.value).then((res) => {
            const data = res.value ? res.value.map(item => ({
                value: item.AreaId,
                label: item.AreaName,
                leaf: node.level >= 1 // 显示4级
            })) : [];
            resolve(data);
        });
    }
};
// 定义事件发射器-刷新列表
const emit = defineEmits(['refreshTable'])
// 打开弹框
const showDialog = async (type, rowData) => {
    ceditModel.value = true
    method.value = type
    const loading = proxy.$loading();//添加遮罩层
    // 选择单位
    await apiCom.getUnitParent({orderby:"CreatedDate desc"}).then((res)=>{
        optionParent.value = res.data.value
    })
    
    if (type === "add") {// 新增
        loading.close()
    } else if(type === "desc"){// 详情
        handleUnitId1Change(rowData.CopyEnterpriseItems[0])
        api.tableList(`UserId=${rowData.UserId}`).then((res) => {
            Object.assign(formdata, {
                Name:res.value[0].Name,
                Phone:res.value[0].MobilePhone,
                IsResponsibleForFilling:res.value[0].IsResponsibleForFilling,
                // AddressId:res.value[0].AddressIds.length==4?[res.value[0].AddressIds[3]]:res.value[0].AddressIds.length==5?[res.value[0].AddressIds[3],res.value[0].AddressIds[4]]:[],
                DetailedAddress:res.value[0].DetailedAddress || "",
                CreatUser:res.value[0].CreatUser || "",
                CreatedTime:dayjs(res.value[0].CreatedTime).format('YYYY-MM-DD HH:mm:ss') || "",
                UnitId1:res.value[0].CopyEnterpriseItems[0],
                UnitId2:res.value[0].CopyEnterpriseItems?.[1] || "",
            })
        }).finally(() => {
            loading.close()
        })
    } else {// 编辑回显
        handleUnitId1Change(rowData.CopyEnterpriseItems[0])
        api.tableList(`UserId=${rowData.UserId}`).then((res) => {
            Object.assign(formdata,{
                Name:res.value[0].Name,
                Phone:res.value[0].MobilePhone,
                IsResponsibleForFilling:res.value[0].IsResponsibleForFilling,
                // AddressId:res.value[0].AddressIds.length==4?[res.value[0].AddressIds[3]]:res.value[0].AddressIds.length==5?[res.value[0].AddressIds[3],res.value[0].AddressIds[4]]:[],
                DetailedAddress:res.value[0].DetailedAddress || "",
                UserId:res.value[0].UserId,
                UnitId1:res.value[0].CopyEnterpriseItems[0],
                UnitId2:res.value[0].CopyEnterpriseItems?.[1] || "",
            })
        }).finally(() => {
            loading.close()
        })
    }
}

// 根据选择的二级单位，联动三级单位
const handleUnitId1Change = (value) => {
    formdata.UnitId2=""
    // enterpriseItems.value=[value]
    if(value=="2510281440550000076"){
        apiCom.getUnitChildNo(value).then((res) => {
            optionChild.value = res.data.value
        })
    }else{
        apiCom.getUnitChildNo(value).then((res) => {
            optionChild.value = res.data.value
        })
    }
}

// 表单校验
const rules=reactive({
    // 用户名称
    Name:[
        { required: true, message: "用户名称不能为空", trigger: 'blur' },
        { pattern: /^[\u4e00-\u9fa5]{1,7}$/, message: "用户名称为1-7个中文字符", trigger: 'blur' }
    ],
    // 手机号
    Phone:[
        { required: true, message: "手机号不能为空", trigger: 'blur' },
        { pattern: /^1[3-9]\d{9}$/, message: "请输入正确的手机号格式", trigger: 'blur' }
    ],
    // 乡镇单位
    UnitId1:[
        { required: true, message: "请选择单位", trigger: 'change' }
    ],
    // 地址
    AddressId:[
        { required: true, message: "请选择地址", trigger: 'change' }
    ]
})
// 表单提交
const save = () => {
    ruleFormRef.value.validate((valid,fields)=>{
        if(valid){
            const loading = proxy.$loading();//添加遮罩层
            if (method.value === "add") {
                api.addSubmit(Object.assign({},formdata,{
                    // AddressId:formdata.AddressId.length == 1 ? formdata.AddressId[0] : formdata.AddressId[1],
                })).then((res) => {
                    ceditModel.value = false //关闭弹框
                    emit('refreshTable')//重载表格
                    ElMessage.success(res.data.msg)
                }).catch((err) => {
                    ElMessage.error(err.message || err.toString())
                }).finally(() => {
                    loading.close()
                })
            } else {
                api.editSubmit(Object.assign({},formdata,{
                    // AddressId:formdata.AddressId.length == 1 ? formdata.AddressId[0] : formdata.AddressId[1],
                })).then((res) => {
                    ceditModel.value = false //关闭弹框
                    emit('refreshTable')//重载表格
                   ElMessage.success(res.data.msg)
                }).catch((err) => {
                    ElMessage.error(err.message || err.toString())
                }).finally(() => {
                    loading.close()
                })
            }
        }
    })
    
}
// 暴露方法，父组件调用
defineExpose({
    showDialog,
})
</script>
<style lang="less" scoped></style>