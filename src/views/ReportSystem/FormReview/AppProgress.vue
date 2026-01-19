<template>
    <el-dialog v-model="projessModel" append-to-body title="审批流程" width="500" :close-on-click-modal="false" top="15px">
        <el-divider style="margin: 0 0 20px 0;" />
        <el-form label-width="100">
            <fieldset>
                <legend>基本信息</legend>
                <!-- 填报标题 -->
                <el-form-item label="填报标题">{{ formInfo.templateName }}</el-form-item>
                <!-- 上报表单编号 -->
                <el-form-item label="上报表单编号">{{ formInfo.formNo }}</el-form-item>
                <!-- 当前进度 -->
                <el-form-item label="当前进度" prop="projess">{{ formInfo.statusName }}</el-form-item>
                <!-- 乡镇 -->
                <el-form-item label="乡镇" v-if="formInfo.townReason && formInfo.townReason.trim() !== ''">
                    <el-input :value="formInfo.townReason" type="textarea" :rows="2" resize="none" disabled />
                </el-form-item>
                <!-- 县级 -->
                <el-form-item label="县级">
                    <el-input :value="formInfo.countyReason" type="textarea" :rows="2" resize="none" disabled />
                </el-form-item>
            </fieldset>
            <fieldset style="max-height: 300px; overflow: auto;">
                <legend>审批流程</legend>
                <el-timeline style="max-width: 600px">
                    <el-timeline-item timestamp="主体发起" placement="top" color="#909399">
                        <el-card>
                            <h4>{{ formInfo.createdByName }}</h4>
                            <p v-if="formInfo.status <= 18">草稿</p>
                            <p v-else>已提交 {{ dayjs(formInfo.createdTime).format('YYYY-MM-DD HH:mm:ss') }}</p>
                        </el-card>
                    </el-timeline-item>
                    <el-timeline-item timestamp="乡镇审批" placement="top" color="#409eff" v-if="formInfo.towns?.length > 0">
                        <el-card >
                            <div v-for="(item, index) in formInfo.towns" :key="index">
                                <h4>{{ item.townApprovalName }}</h4>
                                <p v-if="item.townStatus == 14">已通过 {{ dayjs(item.townUpdatedTime).format('YYYY-MM-DD HH:mm:ss') }}</p>
                                <p v-else-if="item.townStatus == 15">已驳回 {{ dayjs(item.townUpdatedTime).format('YYYY-MM-DD HH:mm:ss') }}</p>
                                <p v-else>待审批</p>
                            </div>
                        </el-card>
                    </el-timeline-item>
                    <el-timeline-item timestamp="县级审批" placement="top" color="#409eff" v-if="formInfo.counties?.length > 0">
                        <el-card>
                            <div v-for="(item, index) in formInfo.counties" :key="index">
                                <h4>{{ item.countyApprovalName }}</h4>
                                <p v-if="item.countyStatus == 14">已通过 {{ dayjs(item.countyUpdatedTime).format('YYYY-MM-DD HH:mm:ss') }}</p>
                                <p v-else-if="item.countyStatus == 15">已驳回 {{ dayjs(item.countyUpdatedTime).format('YYYY-MM-DD HH:mm:ss') }}</p>
                                <p v-else>待审批</p>
                            </div>
                        </el-card>
                    </el-timeline-item>
                    <el-timeline-item timestamp="归档" placement="top" color="#f56c6c"></el-timeline-item>
                </el-timeline>
            </fieldset>
        </el-form>
        <el-divider style="margin: 0;" />
        <template #footer>
            <span class="dialog-footer">
                <el-button @click="projessModel = false">关闭</el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup>
import api from '@/api/ReportSystem/FormReview/index.js'
import {dayjs} from 'element-plus';

const formInfo=ref({})
const projessModel = ref(false) // 审批流程弹框状态
// 打开弹框
const showDialog = async (rowData) => {
    projessModel.value = true 
    api.processView(`formNo=${rowData.formNo}`).then((res) => {
        formInfo.value=res.data||{}
    })
}
// 暴露方法，父组件调用
defineExpose({
    showDialog,
})
</script>
<style lang="less" scoped></style>