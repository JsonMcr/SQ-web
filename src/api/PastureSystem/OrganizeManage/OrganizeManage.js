// 引入公共请求模块
import request from '@/api/token-axios.js'
// import request from '@/utils/request/request.js'
//页面接口
const api={
    // 加载组织树
    getTreeData(){
        return request({
            url:'/',
            method:'get'
        })
    },
}
export default api