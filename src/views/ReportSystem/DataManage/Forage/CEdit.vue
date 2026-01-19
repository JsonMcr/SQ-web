<template>
    <el-dialog v-model="syncCEModel" append-to-body :title="formTitle + isPage" :width="'max-content'"
        max-width="1200px" @open="initFn" :close-on-click-modal="false" top="15px">
        <el-divider style="margin: 0 0 20px 0;" />
        <el-form :model="formdata" ref="ruleFormRef" :rules="rules" label-width="150">
            <!-- 使用visibleFormTemplate计算属性显示过滤后的字段 -->
            <el-form-item v-for="(item, index) in visibleFormTemplate" :key="index" :label="item.label"
                :prop="item.field" :required="item.required">
                <!-- 如果是统计年度字段，显示时间选择框 -->
                <el-date-picker v-model="formdata[item.field]" type="year" format="YYYY" value-format="YYYY"
                    v-if="item.field == 'statistical_year'" :disabled="isEdit == 'view'" />

                <!-- 时间 -->
                <el-date-picker v-model="formdata[item.field]" type="date" value-format="YYYY-MM-DD"
                    v-else-if="item.component == 'dayTime'" :disabled="isEdit == 'view'" />

                <!-- 图片上传 -->
                <div v-else-if="item.component == 'fileImg'">
                    <el-upload v-show="!formdata[item.field]" :ref="(el) => setUploadRef(item.field, el)" name="file"
                        :drag="false" accept="image/*" :before-upload="(file) => beforeUpload(file, item.field)"
                        :http-request="(options) => handleUpload(options, item.field)" :show-file-list="false"
                        list-type="picture-card" :limit="1" :disabled="isEdit == 'view'">
                        <el-icon>
                            <Plus />
                        </el-icon>
                        <template #tip>
                            <div class="el-upload__tip">文件大小不超过5MB</div>
                        </template>
                    </el-upload>
                    <!-- 已上传图片预览 -->
                    <div v-show="formdata[item.field]" class="uploaded-image-container">
                        <el-image :src="getImageUrl(formdata, item.field)" fit="cover" class="uploaded-image"
                            :preview-src-list="[getImageUrl(formdata, item.field)]" />
                        <div v-if="isEdit != 'view'" class="image-actions" @click="handleRemoveImage(item.field)">
                            <el-icon class="delete-icon">
                                <Delete />
                            </el-icon>
                        </div>
                    </div>
                </div>
                <!-- 视频上传 -->
                <div v-else-if="item.component == 'videoFile'">
                    <el-upload name="file" :drag="false" accept="video/*"
                        :before-upload="(file) => beforeUploadVideo(file, item.field)"
                        :http-request="(options) => handleUpload(options, item.field)" :show-file-list="false"
                        :disabled="isEdit == 'view'">
                        <el-button type="primary" size="small" :disabled="isEdit == 'view'">选择视频</el-button>
                        <span style="margin-left: 10px; color: #909399; font-size: 12px;">文件大小不超过100MB</span>
                    </el-upload>
                    <span></span>
                </div>

                <!-- 经纬度 -->
                <div v-else-if="item.component == 'map'">
                    <el-input v-model="formdata[item.field]" style="width: 220px;" />
                    <el-button type="primary" @click="syncMap" style="font-size: 16px;font-weight: 700;"
                        :disabled="isEdit == 'view'">
                        <el-icon>
                            <MapLocation />
                        </el-icon>
                    </el-button>
                </div>

                <!-- 普通单选下拉框 -->
                <el-select v-model="formdata[item.field]" style="width: 220px;" v-else-if="item.component == 'select'"
                    @change="selectChange(item.field, $event)" :disabled="isEdit == 'view'">
                    <el-option v-for="option in item.data" :key="option.value" :label="option.label"
                        :value="option.value" />
                </el-select>
                <!-- 乡镇编码下拉框 -->
                <el-select v-model="formdata[item.field]" style="width: 220px;"
                    v-else-if="item.component == 'code_select'" disabled>
                    <el-option v-for="option in item.data" :key="option.value" :label="option.label"
                        :value="option.value" />
                </el-select>
                <!-- 乡镇名称下拉框 -->
                <el-select v-model="formdata[item.field]" style="width: 220px;"
                    v-else-if="item.component == 'name_select'" @change="nameSelectChange(item.field, $event)"
                    :disabled="isEdit == 'view'">
                    <el-option v-for="option in item.data" :key="option.value" :label="option.label"
                        :value="option.value" />
                </el-select>
                <!-- 月份 -->
                <el-select v-model="formdata[item.field]" style="width: 220px;" v-else-if="item.component == 'mTime'"
                    :disabled="isEdit == 'view'">
                    <el-option v-for="month in 12" :key="month + '月'" :label="month + '月'" :value="month" />
                </el-select>
                <!-- 地块名称 -->
                <el-select v-model="formdata[item.field]" style="width: 220px;"
                    v-else-if="item.component == 'plot_select'" @change="plotSelectChange(item.field, $event)"
                    :disabled="isEdit == 'view'">
                    <el-option v-for="option in item.data" :key="option.value" :label="option.label"
                        :value="option.value" />
                </el-select>
                <!-- 地块面积 -->
                <el-select v-model="formdata[item.field]" style="width: 220px;"
                    v-else-if="item.component == 'plot_area_select'" disabled>
                    <el-option v-for="option in item.data" :key="option.value" :label="option.label"
                        :value="option.value" />
                </el-select>
                <!-- 地块负责人 -->
                <el-select v-model="formdata[item.field]" style="width: 220px;"
                    v-else-if="item.component == 'plot_responsible_person_select'" disabled>
                    <el-option v-for="option in item.data" :key="option.value" :label="option.label"
                        :value="option.value" />
                </el-select>

                <!-- 文本域 -->
                <el-mention v-model="formdata[item.field]" type="textarea" :rows="4" resize="none" style="width: 220px;"
                    v-else-if="item.component == 'textarea'" :disabled="isEdit == 'view'" />

                <!-- 显示列表类型 -->
                <div v-else-if="item.component == 'array'">
                    <!-- 添加按钮 -->
                    <el-button type="primary" size="small" @click="addArrayItem(item)"
                        v-if="isEdit != 'view'">添加</el-button>
                    <el-table :data="formdata[item.field] || []" border>
                        <!-- 动态生成列 -->
                        <el-table-column v-for="col in item.items.properties" :key="col.field" :prop="col.field"
                            :label="col.label" width="150">
                            <template #default="scope">
                                <!-- 输入框类型 -->
                                <el-input v-if="col.component === 'input'" v-model="scope.row[col.field]" size="small"
                                    :disabled="isEdit == 'view'" />
                                <!-- 下拉框类型 -->
                                <el-select v-else-if="col.component === 'select'" v-model="scope.row[col.field]"
                                    size="small" style="width: 100%" placeholder="请选择" :disabled="isEdit == 'view'">
                                    <el-option v-for="option in getDictOptions(col.dict_no)" :key="option.value"
                                        :label="option.label" :value="option.value" />
                                </el-select>
                            </template>
                        </el-table-column>
                        <!-- 操作列 -->
                        <el-table-column label="操作" width="80">
                            <template #default="scope">
                                <el-button size="small" type="danger" @click="deleteArrayItem(item.field, scope.$index)"
                                    v-if="isEdit != 'view'">删除</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>

                <!-- 多个输入框，如：视频地址，可添加删除 -->
                <div v-else-if="item.component == 'videoArr'" style="width: 100%;">
                    <!-- 添加按钮 -->
                    <el-button type="primary" size="small" @click="addVideoItem(item)"
                        v-if="isEdit != 'view'">添加</el-button>
                    <div v-for="(video, index) in formdata[item.field] || []" :key="index"
                        style="margin-top: 10px; display: flex; align-items: center;">
                        <el-input v-model="formdata[item.field][index]" placeholder="请输入视频地址"
                            style="width: 220px; margin-right: 10px;" :disabled="isEdit == 'view'" />
                        <el-button size="small" type="danger" @click="deleteVideoItem(item.field, index)"
                            :disabled="formdata[item.field] && formdata[item.field].length <= 1 || isEdit == 'view'"
                            v-if="isEdit != 'view'">删除</el-button>
                    </div>
                </div>

                <!-- 复选框插件 -->
                <div v-else-if="item.component == 'check_box'">
                    <el-checkbox-group v-model="formdata[item.field]" :disabled="isEdit == 'view'">
                        <el-checkbox v-for="option in item.data" :value="option.value" :key="option.value"
                            :label="option.label" :disabled="isEdit == 'view'" />
                    </el-checkbox-group>
                </div>

                <!-- 否则显示输入框 -->
                <el-input v-model="formdata[item.field]" style="width: 220px;" v-else :disabled="isEdit == 'view'" />

                <!-- 显示单位 -->
                <span style="margin-left: 5px;">{{ item.unit }}</span>
            </el-form-item>
        </el-form>
        <el-divider style="margin: 0" />
        <template #footer>
            <span class="dialog-footer">
                <el-button @click="syncCEModel = false">取消</el-button>
                <el-button type="primary" @click="save" v-if="isEdit != 'view'">保存</el-button>
            </span>
        </template>
    </el-dialog>
    <GetLatLonMap ref="getLatLonMapRef" @save-latlon="handleLatLonData" />
</template>
<script setup>
import GetLatLonMap from '@/views/ReportSystem/DataManage/GetLatLonMap.vue' 
import { ElMessage } from 'element-plus'
import { Plus, Delete } from '@element-plus/icons-vue'
import api from '@/api/ReportSystem/DataManage/DataManage.js'

const getLatLonMapRef = ref(null)
const syncCEModel = ref(false)
const isEdit = ref('') // 是否编辑
const isPage = ref('') // 页面类型
const category = ref('')
const formTitle = ref('') // 表单标题
const ruleFormRef = ref(null)// 校验表单变量
const formTemplate = ref({}) // 存储表单属性配置
const formdata = reactive({}) // 动态表单数据
const rules = ref({}) // 表单校验规则
const recordId = ref('') // 记录id
const currentDeviceType = ref('') // 当前选中的设备类型值
const uploadRefs = ref({}) // 存储每个字段对应的 upload 组件 ref
// 图片字段映射关系：外键ID字段 -> 图片URL字段
const fieldMapping = {
    'cover_image_foreignkey_id': 'cover_image',
    'icon_foreignkey_id': 'icon',
    'picture_path_foreignkey_id': 'picture_path',
    'picture_url_foreignkey_id': 'picture_url',
    'insect_image_url_foreignkey_id': 'insect_image_url',
    'variety_image_foreignkey_id': 'variety_image',
    'growth_image_url_foreignkey_id': 'growth_image_url',
    'device_icon_url_foreignkey_id': 'device_icon_url'
}
// 定义事件发射器-刷新列表
const emit = defineEmits(['refreshTable'])
const { proxy } = getCurrentInstance();

// 打开弹框
const showDialog = (param, categoryParam, recordParam, rowDataParam) => {
    syncCEModel.value = true
    category.value = categoryParam
    recordId.value = recordParam
    isPage.value = param == "add" ? "新建" : param == "edit" ? "编辑" : "查看"
    isEdit.value = param
    if (param == 'add') {//新建
        // 重置表单数据,清空响应式对象
        currentDeviceType.value = ''; // 重置设备类型值
    } else {//编辑和查看
        console.log("编辑回显行数据", rowDataParam)
        // 回显
        const extraData = { statistical_year: String(rowDataParam.statistical_year) }
        // 只有当icon_position存在时才添加
        if (rowDataParam.icon_position) {
            extraData.icon_position = `${rowDataParam.icon_position.lat}，${rowDataParam.icon_position.lng}`
        } else if (rowDataParam.device_location) {
            extraData.device_location = `${rowDataParam.device_location.lat}，${rowDataParam.device_location.lng}`
        }
        // 设置当前设备类型值，确保编辑时显示正确的字段
        if (rowDataParam.device_type_foreignkey_id) {
            currentDeviceType.value = rowDataParam.device_type_foreignkey_id;
        }
        Object.assign(formdata, rowDataParam, extraData)
    }
}

const initFn = async () => {
    const loading = proxy.$loading();//添加遮罩层
    // 新建、编辑模板初始化
    await api.initCEdata(category.value).then((res) => {
        console.log("弹框中的字段", res.data.addPageListTemplate)
        // 保存标题
        formTitle.value = res.data.addPageListTemplate.title
        const newColumns = res.data.addPageListTemplate.columns || []
        if (JSON.stringify(formTemplate.value) !== JSON.stringify(newColumns)) {
            formTemplate.value = newColumns
        }
        // 初始化表单数据
        formTemplate.value.forEach(item => {
            // 对于数组类型，初始化为空数组
            if (item.component === 'array') {
                if (!formdata[item.field]) {
                    formdata[item.field] = [];
                }
            } else if (item.component === 'videoArr') {
                // 对于视频数组类型，初始化为包含一个空字符串的数组
                if (!formdata[item.field]) {
                    formdata[item.field] = [''];
                }
            } else if (item.component === 'check_box') {
                // 对于复选框类型，初始化为空数组
                if (!formdata[item.field]) {
                    formdata[item.field] = [];
                }
            } else if (!formdata[item.field]) {
                // 如果是统计年度字段且是新建模式，设置为当前年份
                if (item.field === 'statistical_year' && isEdit.value === 'add') {
                    formdata[item.field] = new Date().getFullYear().toString();
                } else {
                    // 其他类型初始化为空值
                    formdata[item.field] = '';
                }
            }
        })
        // 动态生成表单校验规则
        const dynamicRules = {}
        formTemplate.value.forEach(item => {
            dynamicRules[item.field] = []
            //校验必填
            if (item.required == true) {
                dynamicRules[item.field].push({ required: true, message: `${item.label}不允许为空`, trigger: 'blur' })
            }
            //校验数字类型 type：number  multipleOf：0.01
            if (item.type == 'number') {
                dynamicRules[item.field].push({ type: 'number', min: 0, message: '格式错误，输入值必须为非负数', trigger: 'blur', transform: (value) => Number(value) })
                if (item.multipleOf == '0.01') {
                    dynamicRules[item.field].push({ pattern: /^\d+(\.\d{1,2})?$/, message: "保留两位小数。如：0.01", trigger: 'blur' })
                }
            }
            // 校验整数
            if (item.type == 'integer') {
                dynamicRules[item.field].push({ type: 'integer', min: item.validate.min, max: item.validate.max, message: `格式错误，值为${item.validate.min}-${item.validate.max}的整数`, trigger: 'blur', transform: (value) => Number(value) })
            }
            //校验任意数字（负数、0、正数）
            if (item.type == 'anyNumber') {
                dynamicRules[item.field].push({ type: 'number', message: `格式错误，请输入数字`, trigger: 'blur', transform: (value) => Number(value) })
                if (item.multipleOf == '0.01') {
                    dynamicRules[item.field].push({ pattern: /^-?\d+(\.\d{1,2})?$/, message: "保留两位小数。如：0.01 或 -0.01", trigger: 'blur' })
                }
            }
            //校验名称字符串
            if (item.validate == 'name') {
                dynamicRules[item.field].push({ min: 1, max: 25, message: "请输入1-25个字符", trigger: 'blur' })
            }
            //校验文本域
            if (item.validate == 'textarea') {
                dynamicRules[item.field].push({ min: 1, max: 500, message: "请输入1-500个字符", trigger: 'blur' })
            }
            //校验url
            // if(item.validate == 'url'){
            //     dynamicRules[item.field].push({ type: 'url',message: "请输入正确的地址，例如：https://www.shiqu.com", trigger: 'blur' })
            // }
        })
        // 检查规则是否变化，避免重复赋值导致警告
        if (JSON.stringify(rules.value) !== JSON.stringify(dynamicRules)) {
            rules.value = dynamicRules
        }
    }).finally(() => {
        loading.close();//关闭遮罩层
    })
}
// 上传之前触发
const beforeUpload = (file, fieldName) => {
    // 检查文件大小，限制为5MB
    const isLt5M = file.size / 1024 / 1024 < 5
    if (!isLt5M) {
        ElMessage.error('上传图片大小不能超过 5MB!')
        return false
    }
    return true
}
const beforeUploadVideo = (file, fieldName) => {
    // 检查文件大小，限制为100MB
    const isLt100M = file.size / 1024 / 1024 < 100
    if (!isLt100M) {
        ElMessage.error('上传视频大小不能超过 100MB!')
        return false
    }
    return true
}

const handleUpload = (options, fieldName) => {
    const loading = proxy.$loading();//添加遮罩层
    const { file } = options
    const formData = new FormData()
    formData.append('file', file)
    // 上传文件服务器
    api.fileServerUrl(formData).then((res) => {
        const arrUrl = [];
        arrUrl.push(res.data.data.key)
        const imageUrl = res.data.data.url
        // 上传之后显示图片
        if (fieldMapping[fieldName]) {
            formdata[fieldMapping[fieldName]] = imageUrl
            formdata[fieldName] = 'temp_' + Date.now()  // 触发vue的dom更新，否则图片不显示
        }
        // 保存到后端
        api.uploadImg({ fileUrls: arrUrl }).then((r) => {

            // 将上传的图片URL保存到对应的表单字段
            formdata[fieldName] = r.data.numericalOrder
        }).catch((err) => {
            ElMessage.error(err.msg || err.toString())
        })
    }).catch((error) => {
        ElMessage.error('上传失败，请重试')
    }).finally(() => {
        loading.close();//关闭遮罩层
    })
}
// 点击保存触发
const save = () => {
    ruleFormRef.value.validate((valid, fields) => {
        if (valid) {// 表单验证通过，提交数据
            const loading = proxy.$loading();//添加遮罩层
            const now = new Date()
            const year = now.getFullYear()
            const month = String(now.getMonth() + 1).padStart(2, '0')
            const day = String(now.getDate()).padStart(2, '0')
            const hours = String(now.getHours()).padStart(2, '0')
            const minutes = String(now.getMinutes()).padStart(2, '0')
            const seconds = String(now.getSeconds()).padStart(2, '0')
            formdata.created_time = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`

            // 在提交前转换数字类型的字段
            const formDataCopy = JSON.parse(JSON.stringify(formdata)) // 深拷贝表单数据
            formTemplate.value.forEach(item => {
                // 将type为number或anyNumber的字段转换为数字
                if ((item.type === 'number' || item.type === 'anyNumber') && item.component !== 'upload') {
                    if (formDataCopy[item.field]) {
                        formDataCopy[item.field] = Number(formDataCopy[item.field])
                    } else {
                        delete formDataCopy[item.field];
                    }
                }
                // 对于数组类型，确保每个子对象中的数字字段也被转换
                if (item.component === 'array' && formDataCopy[item.field]) {
                    formDataCopy[item.field].forEach(arrayItem => {
                        item.items.properties.forEach(prop => {
                            if (prop.type === 'number') {
                                if (arrayItem[prop.field]) {
                                    arrayItem[prop.field] = Number(arrayItem[prop.field]);
                                } else {
                                    delete arrayItem[prop.field];
                                }
                            }
                        });
                    });
                }
                // 对于视频数组类型，过滤掉空字符串
                if (item.component === 'videoArr' && formDataCopy[item.field]) {
                    formDataCopy[item.field] = formDataCopy[item.field].filter(url => url && url.trim() !== '');
                }
            })
            // 处理经纬度字段格式转换
            if (formDataCopy.icon_position && typeof formDataCopy.icon_position === 'string') {
                const parts = formDataCopy.icon_position.split('，');
                if (parts.length === 2) {
                    formDataCopy.icon_position = {
                        lat: parseFloat(parts[0]),
                        lng: parseFloat(parts[1])
                    };
                }
            }

            // 处理设备位置字段格式转换（与icon_position保持一致）
            if (formDataCopy.device_location && typeof formDataCopy.device_location === 'string') {
                const parts = formDataCopy.device_location.split('，');
                if (parts.length === 2) {
                    formDataCopy.device_location = {
                        lat: parseFloat(parts[0]),
                        lng: parseFloat(parts[1])
                    };
                }
            }

            let submitDataAdd = Object.assign({}, {
                statisticalYear: formDataCopy.statistical_year,
                CreatedTime: `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`,
                businessTypeId: category.value
            }, { dataContent: formDataCopy })

            let submitDataEdit = Object.assign({}, {
                recordId: recordId.value,
                statisticalYear: formDataCopy.statistical_year,
                CreatedTime: `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`,
                businessTypeId: category.value
            }, { dataContent: formDataCopy })
            if (isEdit.value == 'edit') {// 编辑提交
                api.tableRowSubmit(submitDataEdit).then(() => {
                    syncCEModel.value = false //关闭弹框
                    emit('refreshTable')//重载表格
                    ElMessage.success('编辑成功')
                }).catch((err) => {
                    ElMessage.error(err.message || err.toString())
                }).finally(() => {
                    loading.close();//关闭遮罩层
                })
            } else {// 新建提交
                api.tableAddSubmit(submitDataAdd).then(() => {
                    syncCEModel.value = false //关闭弹框
                    emit('refreshTable')//重载表格
                    ElMessage.success('新建成功')
                }).catch((err) => {
                    ElMessage.error(err.message || err.toString())
                }).finally(() => {
                    loading.close();//关闭遮罩层
                })
            }
        } else {
            console.log('校验失败字段', fields)
        }
    })
}
const syncMap = () => {
    // 查找表单中的经纬度字段
    let latLonData = null;

    // 首先检查 icon_position 字段
    if (formdata.icon_position && typeof formdata.icon_position === 'string') {
        const parts = formdata.icon_position.split('，');
        if (parts.length === 2) {
            latLonData = {
                lat: parseFloat(parts[0]),
                lng: parseFloat(parts[1])
            };
        }
    }

    // 如果 icon_position 没有有效数据，检查其他可能的经纬度字段
    if (!latLonData) {
        formTemplate.value.forEach(item => {
            if (item.component === 'map' && formdata[item.field]) {
                const parts = formdata[item.field].split('，');
                if (parts.length === 2) {
                    latLonData = {
                        lat: parseFloat(parts[0]),
                        lng: parseFloat(parts[1])
                    };
                }
            }
        });
    }

    // 调用地图组件的 showDialog 方法，传递经纬度数据
    getLatLonMapRef.value.showDialog(latLonData);
}

// 从地图组件中获取经纬度，回显
const handleLatLonData = (latLonData) => {
    formTemplate.value.forEach(item => {
        if (item.component === 'map') {
            formdata[item.field] = `${latLonData.latitude}，${latLonData.longitude}`;
        }
    });
}

// 处理名称下拉框变化，将选中的值赋给编码下拉框
const nameSelectChange = (fieldName, value) => {
    formdata.township_code_foreignkey_id = value
}
// 根据地块名称，选中负责人和地块面积
const plotSelectChange = (fieldName, value) => {
    formdata.plot_area_mu_foreignkey_id = value
    formdata.plot_responsible_person_foreignkey_id = value
}

// 计算属性：过滤后的表单模板
const visibleFormTemplate = computed(() => {
    if (!formTemplate.value || !Array.isArray(formTemplate.value)) {
        return [];
    }
    return formTemplate.value.filter(item => shouldShowField(item));
});

// 判断字段是否应该显示的计算属性
const shouldShowField = (item) => {
    // 添加空值检查
    if (!item || typeof item !== 'object') {
        return false;
    }

    // 如果字段是created_time，始终不显示
    if (item.field === 'created_time') {
        return false;
    }

    // 如果字段没有device_type_scope属性，默认显示
    if (!item.device_type_scope) {
        return true;
    }

    // 如果字段有device_type_scope属性，但当前没有选中设备类型，不显示
    if (!currentDeviceType.value) {
        return false;
    }

    // 如果字段有device_type_scope属性，且值与当前选中的设备类型值相同，则显示
    return item.device_type_scope === currentDeviceType.value;
}
//普通下拉框的事件
const selectChange = (fieldName, value) => {
    if (fieldName == 'device_type_foreignkey_id') {
        currentDeviceType.value = value // 保存当前选中的设备类型值
    }
}

// 添加数组项
const addArrayItem = (item) => {
    // 如果表单数据中没有这个数组字段，初始化为空数组
    if (!formdata[item.field]) {
        formdata[item.field] = [];
    }

    // 创建一个新的对象，根据items.properties中的字段初始化
    const newItem = {};
    item.items.properties.forEach(prop => {
        // 根据字段类型设置默认值
        if (prop.type === 'number') {
            // 如果是下拉框类型，不设置默认值，让用户手动选择
            if (prop.component === 'select') {
                newItem[prop.field] = null;
            } else {
                newItem[prop.field] = 0;
            }
        } else {
            newItem[prop.field] = '';
        }
    });

    // 添加到数组中
    formdata[item.field].push(newItem);
}
// 删除数组项
const deleteArrayItem = (fieldName, index) => {
    if (formdata[fieldName] && formdata[fieldName].length > index) {
        formdata[fieldName].splice(index, 1);
    }
}

// 添加视频项
const addVideoItem = (item) => {
    // 如果表单数据中没有这个数组字段，初始化为空数组
    if (!formdata[item.field]) {
        formdata[item.field] = [];
    }

    // 添加一个空字符串到数组中
    formdata[item.field].push('');
}

// 删除视频项
const deleteVideoItem = (fieldName, index) => {
    if (formdata[fieldName] && formdata[fieldName].length > 1) {
        formdata[fieldName].splice(index, 1);
    }
}
// 获取字典选项
const getDictOptions = (dictNo) => {
    return [
        { value: 202511180107, label: '在线' },
        { value: 202511180108, label: '离线' }
    ];
}

// 根据字段名判断应该返回哪个图片URL-编辑回显图片
const getImageUrl = (data, fieldName) => {
    // 根据字段名判断应该返回哪个图片URL
    if (fieldName === 'cover_image_foreignkey_id' && data.cover_image_foreignkey_id) {
        return `${data.cover_image}`;
    } else if (fieldName === 'icon_foreignkey_id' && data.icon_foreignkey_id) {
        return `${data.icon}`;
    } else if (fieldName === 'picture_path_foreignkey_id' && data.picture_path_foreignkey_id) {
        return `${data.picture_path}`;
    } else if (fieldName === 'picture_url_foreignkey_id' && data.picture_url_foreignkey_id) {
        return `${data.picture_url}`;
    } else if (fieldName === 'insect_image_url_foreignkey_id' && data.insect_image_url_foreignkey_id) {
        return `${data.insect_image_url}`;
    } else if (fieldName === 'variety_image_foreignkey_id' && data.variety_image_foreignkey_id) {
        return `${data.variety_image}`;
    } else if (fieldName === 'growth_image_url_foreignkey_id' && data.growth_image_url_foreignkey_id) {
        return `${data.growth_image_url}`;
    } else if (fieldName === 'device_icon_url_foreignkey_id' && data.device_icon_url_foreignkey_id) {
        return `${data.device_icon_url}`;
    }
}

// 设置 upload 组件的 ref
const setUploadRef = (fieldName, el) => {
    if (el) {
        uploadRefs.value[fieldName] = el
    }
}

// 处理图片删除
const handleRemoveImage = (fieldName) => {
    // 清空外键ID字段
    formdata[fieldName] = '';
    // 同时清空对应的图片URL字段（如果存在映射关系）
    const urlField = fieldMapping[fieldName];
    if (urlField) {
        formdata[urlField] = '';
    }
    // 清空 el-upload 组件的内部文件列表
    if (uploadRefs.value[fieldName]) {
        uploadRefs.value[fieldName].clearFiles()
    }
    ElMessage.success('图片已删除');
}

// 暴露方法，父组件调用
defineExpose({
    showDialog,
})
</script>
<style scoped lang="less">
.el-upload__tip {
    font-size: 12px;
    color: #999;
    margin-top: 5px;
}

/* 禁用图片预览功能 */
:deep(.el-upload-list__item-preview) {
    display: none !important;
}

/* 已上传图片容器样式 */
.uploaded-image-container {
    position: relative;
    width: 148px;
    height: 148px;
    border-radius: 6px;
    overflow: hidden;
    border: 1px solid #dcdfe6;
}

.uploaded-image {
    width: 100%;
    height: 100%;
    display: block;
}

.image-actions {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.5);
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s;
    cursor: pointer;
}

.uploaded-image-container:hover .image-actions {
    opacity: 1;
}

.delete-icon {
    color: #fff;
    font-size: 16px;
}
</style>
