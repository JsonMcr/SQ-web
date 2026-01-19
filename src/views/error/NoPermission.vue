<template>
    <div class="no-permission-container">
        <div class="no-permission-content">
            <div class="error-icon">🚫</div>
            <div class="error-title">无权限访问</div>
            <div class="error-description">抱歉，您没有权限访问此页面</div>
            <div class="error-description-sub">请联系管理员获取相应权限</div>
            <!-- <div class="error-actions">
                <el-button type="primary" @click="goHome">返回首页</el-button>
                <el-button v-if="redirectPath" @click="goBack">返回上一页</el-button>
            </div> -->
        </div>
    </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router';
import { computed } from 'vue';

const router = useRouter();
const route = useRoute();

const redirectPath = computed(() => route.query.redirect);

const goHome = () => {
    router.push('/');
};

const goBack = () => {
    if (redirectPath.value) {
        router.push(redirectPath.value);
    } else {
        router.go(-1);
    }
};
</script>

<style scoped lang="less">
.no-permission-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}

.no-permission-content {
    text-align: center;
}

.error-icon {
    font-size: 80px;
    margin-bottom: 20px;
}

.error-title {
    font-size: 32px;
    font-weight: 600;
    margin-bottom: 16px;
}

.error-description {
    font-size: 18px;
    margin-bottom: 8px;
    opacity: 0.95;
}

.error-description-sub {
    font-size: 14px;
    margin-bottom: 32px;
    opacity: 0.8;
}

.error-actions {
    display: flex;
    gap: 16px;
    justify-content: center;
}
</style>
