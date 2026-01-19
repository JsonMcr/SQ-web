<template>
    <el-dialog v-model="blockModel" append-to-body title="绑定地块" width="500" :close-on-click-modal="false" top="15px">
        <el-form :model="formdata" ref="ruleFormRef" :rules="rules" label-width="123">
            <!-- 基地名称 -->
            <el-form-item label="基地名称" prop="farmName">
                <el-input v-model="formdata.farmName" disabled />
            </el-form-item>
            <!-- 包含地块 -->
            <el-form-item label="包含地块" prop="plotNos">
                <el-select v-model="formdata.plotNos" clearable multiple @change="selectChange" collapse-tags  collapse-tags-tooltip :max-collapse-tags="1" :disabled="method == 'desc'">
                    <el-option v-for="option in plotNosArr" :key="option.plotNo" :label="option.plotName" :value="option.plotNo" />
                </el-select>
            </el-form-item>
            <!-- 种植地块展示 -->
            <el-form-item label="种植地块展示" prop="phone">
                <div style="max-height:130px;overflow-y: auto;">
                    <div v-for="(plot, plotNo) in formBlock" :key="plotNo">
                        <el-input :model-value="`地块：${plot.PlotName} &nbsp;&nbsp; 面积：${plot.PlotArea}亩`" disabled style="width: 330px;"/>
                    </div>
                    <div v-if="Object.keys(formBlock).length === 0" style="color: #ccc;">请选择地块</div>
                </div>
            </el-form-item>
            <!-- 地图位置信息 -->
            <el-form-item label="位置信息" prop="position">
                <DrawArea :coordinates="plotCoordinates" @mapReady="handleMapReady"/>
            </el-form-item>
            <!-- 地块面积 -->
            <el-form-item label="地块面积" prop="area">
                <el-input v-model="formdata.area" disabled />
            </el-form-item>
        </el-form>
        <template #footer>
            <span class="dialog-footer">
                <el-button @click="blockModel = false">取消</el-button>
                <el-button type="primary" @click="save" v-if="method != 'desc'">保存</el-button>
            </span>
        </template>

    </el-dialog>
</template>

<script setup>
import api from '@/api/PastureSystem/Base/index.js'
import { ElMessage } from 'element-plus'
import DrawArea from '@/components/DrawArea.vue'
const { proxy } = getCurrentInstance();

const formdata = reactive({
    farmName: "",
    plotNos: [],
    farmNo: "",
    area: "",
})
let formBlock = reactive({})
const blockModel = ref(false)
const ruleFormRef = ref(null)
const plotNosArr = ref([])
const method = ref('')

// 地图相关数据
const plotCoordinates = ref([]) // 当前地块的经纬度数据，初始化为数组以支持多个地块

// 地图准备就绪回调
const handleMapReady = (map) => {
    console.log('地图已准备就绪', map)
}

const geoJsonToCoordinates = (geoJson) => {
  if (!geoJson || geoJson.type !== 'Polygon' || !geoJson.coordinates) return []
  
  // 根据接口适配数据
  return geoJson.coordinates[0].map(([lng, lat]) => ({
    longitude: lng,
    latitude: lat
  }))
}

// 打开弹框
const showDialog = async (type, rowData) => {
    method.value = type
    blockModel.value = true
    const loading = proxy.$loading();//添加遮罩层
    formdata.farmNo = rowData.farmNo
    await api.getBlocks(`farmNo=${rowData.farmNo}`).then((res) => {
        plotNosArr.value = res.value || []
    })
    // 回显
    await api.bindShow(`farmNo=${rowData.farmNo}`).then((res) => {
        formdata.farmName=res.data.farmName
        formdata.plotNos=res.data.plotNos
        
        // 处理plotDtos数据，回显地块信息
        if (res.data.plotDtos && res.data.plotDtos.length > 0) {
            // 清空formBlock对象
            Object.keys(formBlock).forEach(key => delete formBlock[key])
            
            // 初始化plotCoordinates为数组，用于存储多个地块的经纬度数据
            plotCoordinates.value = []
            
            // 重置总面积
            let totalArea = 0
            
            // 遍历plotDtos，根据plotNos中的地块ID匹配
            res.data.plotDtos.forEach(plotDto => {
                // 确保这个地块在plotNos中
                if (res.data.plotNos.includes(plotDto.plotNo)) {
                    // 将地块信息添加到formBlock对象中
                    formBlock[plotDto.plotNo] = {
                        PlotName: plotDto.plotName,
                        PlotArea: plotDto.plotArea,
                        GeoJson: JSON.parse(plotDto.geoJson)
                    }
                    
                    // 累加面积
                    totalArea += Number(plotDto.plotArea) || 0
                    
                    // 解析GeoJson并添加到plotCoordinates
                    if (plotDto.geoJson) {
                        try {
                            const geoJsonData = geoJsonToCoordinates(JSON.parse(plotDto.geoJson))
                            plotCoordinates.value.push(geoJsonData)
                        } catch (error) {
                            console.error('解析GeoJson失败:', error)
                        }
                    }
                }
            })
            // 设置总面积
            formdata.area = totalArea.toString()
        }
    }).finally(() => {
        loading.close();//关闭遮罩层
    })
}

// 根据下拉框显示地块
const selectChange = (values) => {
    // 清空formBlock对象
    Object.keys(formBlock).forEach(key => delete formBlock[key])

    // 重置总面积
    let totalArea = 0
    
    // 初始化plotCoordinates为数组，用于存储多个地块的经纬度数据
    plotCoordinates.value = []

    // 遍历选中的值
    values.forEach(value => {
        const selectedPlot = plotNosArr.value.find(plot => plot.PlotNo === value)
        if (selectedPlot) {
            // 将选中的地块信息添加到 formBlock 对象中
            formBlock[value] = {
                PlotName: selectedPlot.PlotName,//地块名称
                PlotArea: selectedPlot.PlotArea,//地块面积
                GeoJson: JSON.parse(selectedPlot.GeoJson)//地块GeoJson
            }
            // 累加面积（将字符串转换为数字）
            totalArea += Number(selectedPlot.PlotArea) || 0
            
            // 解析GeoJson并添加到plotCoordinates
            if (selectedPlot.GeoJson) {
                try {
                    const geoJsonData = geoJsonToCoordinates(JSON.parse(selectedPlot.GeoJson))
                    plotCoordinates.value.push(geoJsonData)
                } catch (error) {
                    console.error('解析GeoJson失败:', error)
                }
            }
        }
    })
    
    // 设置总面积
    formdata.area = totalArea.toString()
}

// 表单校验
const rules = reactive({
    // 基地名称
    farmName: [
        { required: true, message: "基地名称", trigger: 'blur' },
    ],
    // 地块选择
    plotNos: [
        { required: true, message: "请选择包含地块", trigger: 'change' },
    ],
})
// 表单提交
const save = () => {
    ruleFormRef.value.validate((valid, fields) => {
        if (valid) {
            api.bindSubmit(formdata).then((res) => {
                console.log(res)
                if (res.code == 0) {
                    blockModel.value = false //关闭弹框
                    emit('refreshTable')//重载表格
                    ElMessage.success("绑定成功")
                }
            })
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