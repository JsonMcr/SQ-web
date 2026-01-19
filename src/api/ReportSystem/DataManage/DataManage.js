// 引入公共请求模块
import Http from '@/api/token-axios.js'
import { instance } from '@/api/token-axios.js'
const API_URL = import.meta.env.VITE_API_FILLIN_URL
const BASE_URL = import.meta.env.VITE_API_BASE_URL
const FILE_URL = import.meta.env.VITE_API_FILE_URL
// 页面接口
const api={
    // 页面初始化加载大屏接口
    initBigScr(){
        return Http.get(API_URL+'/odata/ScreenConfigOData')
    },
    // 切换大屏加载产值明细
    bigScrDetail(param){
        return Http.get(API_URL+'/odata/FillingBusinessTypeOData('+param+')')
    },
    // 动态获取新建和编辑页面初始化的字段和其他数据
    initCEdata(param){
        return Http.get(API_URL+'/FillingBusinessTypeTemplate/'+param)
    },
    // 表格-获取表头
    tableTiele(param){
        return Http.get(API_URL+'/FillingBusinessTypeTemplate/'+param)
    },
    // 表格-获取数据
    tableList(param){
        return Http.get(API_URL+'/odata/FillingDataRecordOData?'+param)
    },
    // 表格-编辑提交
    tableRowSubmit(param){
        return Http.put(API_URL+'/FillingDataRecord', param)
    },
    // 表格-新建提交
    tableAddSubmit(param){
        return Http.post(API_URL+'/FillingDataRecord', param)
    },
    // 表格-行删除
    tableRowDel(param){
        return Http.delete(API_URL+'/FillingDataRecord/'+param)
    },
    // 获取编码
    getCodes(){
        return Http.get(BASE_URL+'odata/BsAreaOData?AreaId=1990')
    },
    // 文件服务器地址
    fileServerUrl(param){
        // 对于FormData，直接使用instance.post，避免Http.post的JSON处理
        return instance.post(FILE_URL+'/persistentUpload', param, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })
    },
    // 上传图标后端地址
    uploadImg(file) {
        return Http.post(API_URL+'/FileAddressRelation', file)
    },
    // 填报负责人
    getUserList(){
        return Http.get(BASE_URL+'/odata/UserData')
    }
}
export default api