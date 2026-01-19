<template>
    <div class="not-found-container">
        <div class="not-found-content">
            <div class="error-code">404</div>
            <div class="error-title">页面不存在</div>
            <div class="error-description">抱歉，您访问的页面不存在或已被移除</div>
            <!-- <div class="error-actions">
                <el-button type="primary" @click="goHome">返回首页</el-button>
                <el-button @click="goBack">返回上一页</el-button>
            </div> -->
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

const goHome = () => {
    router.push('/');
};

const goBack = () => {
    router.go(-1);
};
</script>

<style scoped lang="less">
.not-found-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.not-found-content {
    text-align: center;
    color: #fff;
}

.error-code {
    font-size: 120px;
    font-weight: bold;
    line-height: 1;
    margin-bottom: 20px;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.error-title {
    font-size: 32px;
    font-weight: 600;
    margin-bottom: 16px;
}

.error-description {
    font-size: 16px;
    margin-bottom: 32px;
    opacity: 0.9;
}

.error-actions {
    display: flex;
    gap: 16px;
    justify-content: center;
}
</style>

