<template>
    <el-dialog v-model="geiLatLonModel" append-to-body title="地图" width="50%" :close-on-click-modal="false" top="15px"> 
        <GetLatLon ref="getLatLonRef" />
        <template #footer>
            <span class="dialog-footer">
                <el-button @click="geiLatLonModel = false">取消</el-button>
                <el-button type="primary" @click="save">保存</el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup>
import GetLatLon from '@/components/GetLatLon.vue';
import { ElMessage } from 'element-plus';

const geiLatLonModel = ref(false)// 弹窗变量
const getLatLonRef = ref(null)// 获取子组件引用
// 打开弹框
const showDialog = (latLonData = null) => {
  geiLatLonModel.value = true
  
  // 如果有经纬度数据，在地图打开后设置标记点
  if (latLonData && latLonData.lat && latLonData.lng) {
    // 使用 nextTick 确保地图组件已经渲染，再延迟一点确保地图完全加载
    nextTick(() => {
      setTimeout(() => {
        if (getLatLonRef.value) {
          getLatLonRef.value.setSpecificMarker(latLonData.lng, latLonData.lat);
        }
      }, 300); // 延迟300ms确保地图组件完全初始化
    });
  }
}

// 保存经纬度
const save = () => {
  if (getLatLonRef.value) {
    const latLonData = getLatLonRef.value.getLatLon();
    if (latLonData.longitude && latLonData.latitude) {
      // 发送给父组件
      ElMessage.success(`经度: ${latLonData.longitude}, 纬度: ${latLonData.latitude}`);
      emit('save-latlon', latLonData);// 通过自定义事件将数据传递给父组件
      geiLatLonModel.value = false;// 关闭弹窗
    } else {
      ElMessage.warning('请先在地图上选择位置');
    }
  }
}

// 定义自定义事件-给父组件发射
const emit = defineEmits(['save-latlon']);

// 暴露方法，父组件调用
defineExpose({
  showDialog,
})
</script>
<style scoped lang="less"></style>
