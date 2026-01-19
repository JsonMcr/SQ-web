import { createRouter, createWebHistory } from "vue-router";
const routes = [
    {
        path: "/",
        redirect: "/largeScreen",
    },
    {
        meta: { title: "大屏" },
        path: "/largeScreen",
        name: "largeScreen",
        redirect: "largeScreen/husbandryOverview",
        component: () => {
            return import("@/views/LargeScreen/index.vue");
        },
        children: [
            {
                mate: {
                    title: "农牧总览",
                },
                path: "husbandryOverview",
                name: "husbandryOverview",
                component: () =>
                    import(
                        "@/views/LargeScreen/pages/husbandryOverview/husbandryOverview.vue"
                    ),
            },
            {
                mate: {
                    title: "牧草产业",
                },
                path: "grassIndustry",
                name: "grassIndustry",
                component: () =>
                    import(
                        "@/views/LargeScreen/pages/grassIndustry/grassIndustry.vue"
                    ),
            },
            {
                mate: {
                    title: "牦牛产业",
                },
                path: "yakIndustry",
                name: "yakIndustry",
                component: () =>
                    import(
                        "@/views/LargeScreen/pages/yakIndustry/yakIndustry.vue"
                    ),
            },
            {
                mate: {
                    title: "藏系绵羊",
                },
                path: "tibetanSheep",
                name: "tibetanSheep",
                component: () =>
                    import(
                        "@/views/LargeScreen/pages/tibetanSheep/tibetanSheep.vue"
                    ),
            },
            {
                mate: {
                    title: "农特产品",
                },
                path: "specialtyAgriculturalProducts",
                name: "specialtyAgriculturalProducts",
                component: () =>
                    import(
                        "@/views/LargeScreen/pages/specialtyAgriculturalProducts/specialtyAgriculturalProducts.vue"
                    ),
            },
            {
                mate: {
                    title: "中藏药",
                },
                path: "chineseTibetanMedicine",
                name: "chineseTibetanMedicine",
                component: () =>
                    import(
                        "@/views/LargeScreen/pages/chineseTibetanMedicine/chineseTibetanMedicine.vue"
                    ),
            },
        ],
    },
    {
        meta: { title: "组织机构管理" },
        path: "/orgManage",
        name: "orgManage",
        component: () => {
            return import("@/views/PastureSystem/OrganizeManage/Index.vue");
        }
    },
    {
        meta: { title: "数据管理" },
        path: "/dataManage",
        name: "dataManage",
        children: [
            {
                meta: { title: "农牧业总览" },
                path: "animalHusbandry",
                name: "animalHusbandry",
                component: () => {
                    return import("@/views/ReportSystem/DataManage/AnimalHusbandry/Index.vue")
                }
            },
            {
                meta: { title: "藏系绵羊" },
                path: "sheep",
                name: "sheep",
                component: () => {
                    return import("@/views/ReportSystem/DataManage/Sheep/Index.vue")
                }
            },
            {
                meta: { title: "农特产品" },
                path: "farmProduce",
                name: "farmProduce",
                component: () => {
                    return import("@/views/ReportSystem/DataManage/FarmProduce/Index.vue")
                }
            },
            {
                meta: { title: "中藏药产业" },
                path: "medicine",
                name: "medicine",
                component: () => {
                    return import("@/views/ReportSystem/DataManage/Medicine/Index.vue")
                }
            },
            {
                meta: { title: "牧草产业" },
                path: "forage",
                name: "forage",
                component: () => {
                    return import("@/views/ReportSystem/DataManage/Forage/Index.vue")
                }
            },
            {
                meta: { title: "牦牛产业" },
                path: "yak",
                name: "yak",
                component: () => {
                    return import("@/views/ReportSystem/DataManage/Yak/Index.vue")
                }
            }
        ]
    },
    {
        meta: { title: "填报用户管理" },
        path: "/userManage",
        name: "userManage",
        component: () => {
            return import("@/views/PastureSystem/UserManage/Index.vue");
        },
    },
    {
        meta: { title: "填报用户管理-乡镇" },
        path: "/userManageTe",
        name: "userManageTe",
        component: () => {
            return import("@/views/ReportSystem/UserManageTe/Index.vue")
        }
    },
    {
        meta: { title: "主体管理" },
        path: "/subjectManage",
        name: "subjectManage",
        component: () => {
            return import("@/views/ReportSystem/MainManage/Index.vue")
        }
    },
    {
        meta: { title: "审批流管理" },
        path: "/arvManage",
        name: "arvManage",
        component: () => {
            return import("@/views/ReportSystem/ArvManage/Index.vue")
        }
    },
    {
        meta: { title: "数据校对与发布" },
        path: "/dataCheck",
        name: "dataCheck",
        component: () => {
            return import("@/views/ReportSystem/DataCheck/Index.vue")
        }
    },
    {
        meta: { title: "表单审核管理" },
        path: "/formReview",
        name: "formReview",
        component: () => {
            return import("@/views/ReportSystem/FormReview/Index.vue")
        }
    },
    {
        meta: { title: "模板填报管理" },
        path: "/fillTpl",
        name: "fillTpl",
        component: () => {
            return import("@/views/ReportSystem/FillTpl/Index.vue")
        }
    },
    {
        meta: { title: "农牧单位注册" },
        path: "/registEnterprise",
        name: "registEnterprise",
        component: () => {
            return import("@/views/ReportSystem/LevelManage/RegistEnterprise.vue")
        }
    },
    {
        meta: { title: "上报注册" },
        path: "/registReportEnterprise",
        name: "registReportEnterprise",
        component: () => {
            return import("@/views/ReportSystem/LevelManage/RegistReportEnterprise.vue")
        }
    },
    {
        meta: { title: "基地管理" },
        path: "/faBaseManage",
        name: "faBaseManage",
        component: () => {
            return import("@/views/PastureSystem/Base/Index.vue")
        }
    },
    {
        meta: { title: "地块管理" },
        path: "/lang",
        name: "lang",
        component: () => {
            return import("@/views/PastureSystem/Lang/Index.vue")
        }
    },
    // {
    //     meta: {
    //         title: "填报用户管理-无需权限",
    //         noAuth: true,//页面不需要token传true,需要token不用添加这行代码
    //     },
    //     path: "/userManageNo",
    //     name: "userManage",
    //     component: () => {
    //         return import("@/views/UserManage/Index.vue");
    //     }
    // },
    {
        meta: {
            title: "无权限",
            noAuth: true,//页面不需要token传true,需要token不用添加这行代码
        },
        path: "/noPermission",
        name: "noPermission",
        component: () => {
            return import("@/views/error/NoPermission.vue");
        },
    },
    {
        meta: {
            title: "404",
            noAuth: true,
        },
        path: "/:pathMatch(.*)*",
        name: "notFound",
        component: () => {
            return import("@/views/error/NotFound.vue");
        },
    }
]
// 确保 base URL 是正确的
// import.meta.env.BASE_URL 应该来自 vite.config.js 中的 base 配置
// 如果 base 是 "/"，那么 BASE_URL 也应该是 "/"
const baseUrl = import.meta.env.BASE_URL || "/";
// 确保 baseUrl 是相对路径，不是完整 URL
const safeBaseUrl = baseUrl.startsWith('http') ? "/" : baseUrl;

const router = createRouter({
    history: createWebHistory(safeBaseUrl),
    routes,
});

import { PermissionHelper } from "@/utils/permissionHelper.js";
// 全局前置守卫
router.beforeEach(async (to, from, next) => {
    // 白名单的路由直接放行
    if (to.meta.noAuth) {
        next();
        return;
    }
    // 使用通用方法获取token并解析权限
    // to.fullPath 是路由路径（如 /largeScreen/husbandryOverview?appid=...），不包含域名
    // 需要传入完整 URL 以便正确解析参数
    let currentUrl;
    // to.fullPath 应该只是路径部分，不包含域名
    if (to.fullPath.startsWith('http://') || to.fullPath.startsWith('https://')) {
        // 如果已经是完整 URL（不应该发生），直接使用
        currentUrl = to.fullPath;
    } else {
        // 拼接完整 URL：origin + fullPath
        // 确保 to.fullPath 以 / 开头
        const path = to.fullPath.startsWith('/') ? to.fullPath : '/' + to.fullPath;
        currentUrl = window.location.origin + path;
    }
    const { token, tokenInfo } = await PermissionHelper.getTokenAndParsePermissionNotStorage(currentUrl);
    
    // 若没有token 则跳转至无权限页面
    if (!token || !tokenInfo) {
        // 使用 name 而不是 path，避免路径拼接问题
        next({
            name: "noPermission",
        });
        return;
    }

    // 判断权限 若权限为0 则没有权限
    const permissions = tokenInfo.permissions || 0;
    if (permissions == 0) {
        // 使用 name 而不是 path，避免路径拼接问题
        next({
            name: "noPermission",
        });
        return;
    }
    next(); // 继续跳转
});

export default router;
