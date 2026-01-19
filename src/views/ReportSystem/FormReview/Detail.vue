<template>
    <el-dialog v-model="detailModel" append-to-body title="表单审核查看" width="500" :close-on-click-modal="false" top="15px">
        <el-divider style="margin: 0 0 20px 0;" />
        <el-form label-width="110">
            <fieldset>
                <legend>基本信息</legend>
                <!-- 填报标题 -->
                <el-form-item label="填报标题：">{{ formInfo.templateName }}</el-form-item>
                <!-- 上报表单编号 -->
                <el-form-item label="上报表单编号：">{{ formInfo.formNo }}</el-form-item>
                <!-- 上报用户名称 -->
                <el-form-item label="上报用户名称：">{{ formInfo.createdByName }}</el-form-item>
                <!-- 归属主体 -->
                <el-form-item label="归属主体：">{{ formInfo.enterpriseName }}</el-form-item>
                <!-- 用户类型 -->
                <el-form-item label="用户类型：">{{ formInfo.templateTypeName }}</el-form-item>
                <!-- 填报时间截至时间 -->
                <el-form-item label="填报截至时间：">{{ dayjs(formInfo.templateDeadlineTime).format('YYYY-MM-DD HH:mm:ss') }}</el-form-item>
                <!-- 更新时间 -->
                <el-form-item label="数据更新时间：">{{ dayjs(formInfo.updatedTime).format('YYYY-MM-DD HH:mm:ss') }}</el-form-item>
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
                                <input :name="list.field" style="width: 150px;" :value="formIssue[list.field]" :disabled="method == 'view'"/>
                                <span>{{ list.unit }}</span>
                            </div>
                            <!-- 单选框 -->
                            <div v-if="list.component == 'radio'">
                                <span style="margin-right: 5px; width: 100px; display: inline-block;">{{ list.label }}</span>
                                <div v-for="sub in list.componentParams.split(',')" style="display: inline-block;margin-right: 7px;">
                                    <input type="radio" :name="list.field" :value="sub" :checked="formIssue[list.field] == sub" :disabled="method == 'view'"/>
                                    <label>{{ sub }}</label>
                                </div>
                                <span>{{ list.unit }}</span>
                            </div>
                            <!-- 多选框 -->
                            <div v-if="list.component == 'checkbox'">
                                <span style="margin-right: 5px; width: 100px; display: inline-block;">{{ list.label }}</span>
                                <div v-for="sub in list.componentParams.split(',')" style="display: inline-block;margin-right: 7px;">
                                    <input type="checkbox" :name="list.field" :value="sub" :checked="formIssue[list.field]?.includes(sub)" :disabled="method == 'view'"/>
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
                <el-button @click="detailModel = false">关闭</el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup>
import api from '@/api/ReportSystem/FormReview/index.js'
import {dayjs} from 'element-plus';

const detailModel = ref(false) // 详情弹框状态
const infoArr = ref([]) // 回显信息
const formIssue = ref({}) // 表单校验信息 
const formInfo = ref({})
const method = ref("");
// 打开弹框
const showDialog = async (type, rowData) => {
    method.value = type;
    detailModel.value = true 
    api.detailInfo(`formNo=${rowData.formNo}`).then((res) => {
        formInfo.value=res.data.list||{}
        formIssue.value = JSON.parse(res.data.list.formData) || {}
        infoArr.value = JSON.parse(res.data.list.templeData)
    })
}
// 暴露方法，父组件调用
defineExpose({
    showDialog,
})
</script>
<style lang="less" scoped></style>