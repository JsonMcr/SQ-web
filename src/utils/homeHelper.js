/**
 * 例子
    import { getCurrentInstance } from 'vue'
    const { proxy } = getCurrentInstance()
    const handleOpen = () => {
        proxy.$HomeHelper.open({
            title: '新页面',
            url: '/fillin/index?test=123',
            target: 0
        });
    }
*/
import router from '@/router'

export class HomeHelper {
    static open(params) {
        // 获取环境变量中的VITE_BASE_URL
        const VITE_BASE_URL = import.meta.env.VITE_BASE_URL
        // 拼接成完整的url
        let url = VITE_BASE_URL + params.url
        // 使用URL对象解析url
        const u = new URL(url)
        // 判断url中是否包含appid、groupId、enterpriseId 若不包含则拼接
        if (!u.searchParams.has('appid')) u.searchParams.set('appid', window.userInfo.appid)
        if (!u.searchParams.has('groupId')) u.searchParams.set('groupId', window.userInfo.groupId)
        if (!u.searchParams.has('enterpriseId')) u.searchParams.set('enterpriseId', window.userInfo.enterpriseId)
        if (!u.searchParams.has('childEnterpriseId')) u.searchParams.set('childEnterpriseId', window.userInfo.childEnterpriseId)
        // if (!u.searchParams.has('target')) u.searchParams.set('target', params.target)
        // 判断是否为非 iframe 页面
        if (window.self === window.top || params.CurrentPage) {
            // 重新组合url
            url = u.pathname + u.search  // 无域名
            router.push(url);
        } else {
            
            // 重新组合url
            url = u.origin + u.pathname + u.search  // 保留域名
            // 发送消息给父级页面
            window.parent.postMessage({
                fn: 'open', data: {
                    id: params.id ? params.id : Date.now() + Math.random(),
                    url: url,
                    title: params.title,
                    target: params.target ? params.target : 0,
                    iframeName: params.iframeName,
                    tabkey: params.tabkey,
                }
            }, '*')
        }
    }
}