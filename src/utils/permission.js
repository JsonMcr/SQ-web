const status = [
    '$$visible',
    '$$add',
    '$$delete',
    '$$edit',
    '$$audit',
    '$$summary',
    '$$search',
    '$$fixed',
    '$$modify',
    '$$report',
    '$$approval',
    '$$finance',
    '$$track',
    '$$enable',
    '$$review',
    '$$manager',
    '$$making',
];
/**
 * 权限服务
 */
export class PermissionService {
    /**
     * 浏览
     */
    $$visible = false;
    /**
     * 添加
     */
    $$add = false;
    /**
     * 删除
     */
    $$delete = false;
    /**
     * 编辑
     */
    $$edit = false;
    /**
     * 审核
     */
    $$audit = false;
    /**
     * 汇总
     */
    $$summary = false;
    /**
     * 查询
     */
    $$search = false;
    /**
     * 固顶
     */
    $$fixed = false;
    /**
     * 修改
     */
    $$modify = false;
    /**
     * 报表
     */
    $$report = false;
    /**
     * 审批
     */
    $$approval = false;
    /**
     * 财务
     */
    $$finance = false;
    /**
     * 跟踪
     */
    $$track = false;
    /**
     * 停用
     */
    $$enable = false;
    /**
     * 复核
     */
    $$review = false;
    /**
     * 主管
     */
    $$manager = false;
    /**
     * 制单
     */
    $$making = false;
    constructor(code) {
        if (code) {
            this.refresh(code);
        }
    }
    /**
     * 获取权限
     * @param code
     */
    refresh(code) {
        if (code) {
            for (let i = 0; i < status.length; i++) {
                const state = status[i];
                if (state) {
                    this[`${state}`] = (Math.pow(2, i) & code) > 0;
                }
            }
        } else {
            for (let i = 0; i < status.length; i++) {
                this[`${status[i]}`] = false;
            }
        }
    }
}
/**
 * 权限码
 */
export class PermissionCodes {
    /**
     * 浏览
     */
    Retrieve = 1;
    /**
     * 新增
     */
    Create = 2;
    /**
     * 编辑
     */
    Update = 2 << 1;
    /**
     * 删除
     */
    Delete = 2 << 2;
    /**
     * 审核
     */
    Audit = 2 << 3;
    /**
     * 汇总
     */
    Summary = 2 << 4;
    /**
     * 查询
     */
    Search = 2 << 5;
    /**
     * 固顶
     */
    Fixed = 2 << 6;
    /**
     * 修改
     */
    Modify = 2 << 7;
    /**
     * 报表
     */
    Report = 2 << 8;
    /**
     * 审批
     */
    Approval = 2 << 9;
    /**
     * 财务
     */
    Finance = 2 << 10;
    /**
     * 跟踪
     */
    Track = 2 << 11;
    /**
     * 停用
     */
    Enable = 2 << 12;
    /**
     * 复核
     */
    Review = 2 << 13;
    /**
     * 主管
     */
    Manager = 2 << 14;
    /**
     * 制单
     */
    Making = 2 << 15;
}
