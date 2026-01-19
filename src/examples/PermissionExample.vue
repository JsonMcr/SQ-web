<template>
  <div class="permission-example">
    <h2>权限控制示例</h2>
    
    <!-- 权限信息展示 -->
    <div class="permission-info" v-if="tokenInfo">
      <h3>Token 信息</h3>
      <p>用户ID: {{ tokenInfo.user_id }}</p>
      <p>企业ID: {{ tokenInfo.enterprise_id }}</p>
      <p>集团ID: {{ tokenInfo.group_id }}</p>
      <p>菜单ID: {{ tokenInfo.menu_id }}</p>
      <p>权限码: {{ tokenInfo.permissions }}</p>
    </div>

    <!-- 权限按钮组 -->
    <div class="button-group">
      <h3>功能按钮（根据权限显示）</h3>
      
      <!-- 使用 v-if 控制显示 -->
      <button v-if="canView" class="btn btn-primary" @click="handleView">
        查看
      </button>
      
      <button v-if="canAdd" class="btn btn-success" @click="handleAdd">
        新增
      </button>
      
      <button v-if="canEdit" class="btn btn-warning" @click="handleEdit">
        编辑
      </button>
      
      <button v-if="canDelete" class="btn btn-danger" @click="handleDelete">
        删除
      </button>
      
      <button v-if="canAudit" class="btn btn-info" @click="handleAudit">
        审核
      </button>
    </div>

    <!-- 使用 :disabled 控制禁用 -->
    <div class="button-group">
      <h3>功能按钮（根据权限禁用）</h3>
      
      <button 
        :disabled="!canEdit" 
        class="btn btn-warning" 
        @click="handleSave"
      >
        保存（需要编辑权限）
      </button>
      
      <button 
        :disabled="!canDelete" 
        class="btn btn-danger" 
        @click="handleBatchDelete"
      >
        批量删除（需要删除权限）
      </button>
    </div>

    <!-- 权限状态展示 -->
    <div class="permission-status" v-if="permissionService">
      <h3>权限状态</h3>
      <ul>
        <li>浏览: {{ permissionService.$$visible ? '✓' : '✗' }}</li>
        <li>新增: {{ permissionService.$$add ? '✓' : '✗' }}</li>
        <li>编辑: {{ permissionService.$$edit ? '✓' : '✗' }}</li>
        <li>删除: {{ permissionService.$$delete ? '✓' : '✗' }}</li>
        <li>审核: {{ permissionService.$$audit ? '✓' : '✗' }}</li>
        <li>查询: {{ permissionService.$$search ? '✓' : '✗' }}</li>
      </ul>
    </div>

    <!-- 加载状态 -->
    <div v-if="loading" class="loading">
      正在加载权限信息...
    </div>

    <!-- 无权限提示 -->
    <div v-if="!loading && !hasPermission" class="no-permission">
      <p>当前页面无权限访问</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { PermissionHelper } from "@/utils/permissionHelper.js";

// 权限状态
const canView = ref(false);
const canAdd = ref(false);
const canEdit = ref(false);
const canDelete = ref(false);
const canAudit = ref(false);
const hasPermission = ref(false);
const loading = ref(true);

// Token 信息和权限服务
const tokenInfo = ref(null);
const permissionService = ref(null);

onMounted(async () => {
  try {
    loading.value = true;
    
    // 方式1: 获取完整的权限信息（推荐）
    const result = await PermissionHelper.getTokenAndParsePermission();
    
    if (result.permissionService && result.tokenInfo) {
      permissionService.value = result.permissionService;
      tokenInfo.value = result.tokenInfo;
      
      // 设置权限状态
      canView.value = result.permissionService.$$visible;
      canAdd.value = result.permissionService.$$add;
      canEdit.value = result.permissionService.$$edit;
      canDelete.value = result.permissionService.$$delete;
      canAudit.value = result.permissionService.$$audit;
      
      // 检查是否有权限
      hasPermission.value = (result.tokenInfo.permissions || 0) !== 0;
    } else {
      hasPermission.value = false;
    }
  } catch (error) {
    console.error('获取权限失败:', error);
    hasPermission.value = false;
  } finally {
    loading.value = false;
  }
});

// 处理函数
const handleView = () => {
  if (permissionService.value && permissionService.value.$$visible) {
    console.log('执行查看操作');
    // 执行查看逻辑
  }
};

const handleAdd = () => {
  if (permissionService.value && permissionService.value.$$add) {
    console.log('执行新增操作');
    // 执行新增逻辑
  } else {
    alert('没有新增权限');
  }
};

const handleEdit = () => {
  if (permissionService.value && permissionService.value.$$edit) {
    console.log('执行编辑操作');
    // 执行编辑逻辑
  } else {
    alert('没有编辑权限');
  }
};

const handleDelete = () => {
  if (permissionService.value && permissionService.value.$$delete) {
    if (confirm('确定要删除吗？')) {
      console.log('执行删除操作');
      // 执行删除逻辑
    }
  } else {
    alert('没有删除权限');
  }
};

const handleAudit = () => {
  if (permissionService.value && permissionService.value.$$audit) {
    console.log('执行审核操作');
    // 执行审核逻辑
  } else {
    alert('没有审核权限');
  }
};

const handleSave = () => {
  if (permissionService.value && permissionService.value.$$edit) {
    console.log('执行保存操作');
    // 执行保存逻辑
  }
};

const handleBatchDelete = () => {
  if (permissionService.value && permissionService.value.$$delete) {
    if (confirm('确定要批量删除吗？')) {
      console.log('执行批量删除操作');
      // 执行批量删除逻辑
    }
  }
};
</script>

<style scoped>
.permission-example {
  padding: 20px;
}

.permission-info,
.permission-status,
.button-group {
  margin: 20px 0;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.button-group button {
  margin: 5px;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.button-group button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background-color: #007bff;
  color: white;
}

.btn-success {
  background-color: #28a745;
  color: white;
}

.btn-warning {
  background-color: #ffc107;
  color: black;
}

.btn-danger {
  background-color: #dc3545;
  color: white;
}

.btn-info {
  background-color: #17a2b8;
  color: white;
}

.permission-status ul {
  list-style: none;
  padding: 0;
}

.permission-status li {
  padding: 5px 0;
}

.loading,
.no-permission {
  text-align: center;
  padding: 20px;
  color: #666;
}
</style>

