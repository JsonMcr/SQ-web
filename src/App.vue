<template>
  <!-- 页面出口 -->
  <router-view />
</template>
<script setup>
import AuthService from "@/api/auth-token.js";

onMounted(async () => {
  await AuthService.checkLogin();
})
</script>
<style scoped lang="less"></style>
