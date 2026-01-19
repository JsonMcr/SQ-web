<script>
export default {
  name: "Navigation"
}
</script>

<script setup>
import {useRoute, useRouter} from "vue-router";
import {getCurrentInstance} from 'vue';
import {largeScreenStore} from "@/store/largeScreen.js";

const useLargeScreenStore = largeScreenStore();

const isNavigationShow = computed(() => (useLargeScreenStore.isShowSecondaryPage));

const {proxy} = getCurrentInstance();

const router = useRouter();
const route = useRoute();
const navList = reactive([
  {
    txtName: "农牧总览",
    routerName: "husbandryOverview",
    index: 0
  },
  {
    txtName: "牧草产业",
    routerName: "grassIndustry",
    index: 1
  },
  {
    txtName: "牦牛产业",
    routerName: "yakIndustry",
    index: 2
  },
  {
    txtName: "藏系绵羊",
    routerName: "tibetanSheep",
    index: 3
  },
  {
    txtName: "农特产品",
    routerName: "specialtyAgriculturalProducts",
    index: 4
  },
  {
    txtName: "中藏药",
    routerName: "chineseTibetanMedicine",
    index: 5
  },
])

// 返回当前活跃的路由
const currentPath = computed(() => {
  return route.name;
})

let previousPathName = "";
const toPath = (nav) => {
  if (previousPathName === nav.routerName) return;
  previousPathName = nav.routerName;
  // router.push({
  //   name: nav.routerName
  // })
  proxy.$HomeHelper.open({
    title: '新页面',
    url: `/largeScreen/${nav.routerName}`,
    target: 0,
    CurrentPage: true
  });
}
</script>


<template>
    <div class="navBox" v-show="isNavigationShow">
        <div class="nav no-select"
             @click="toPath(nav)"
             :class="[{activeNav:currentPath === nav.routerName}]"
             v-for="nav in navList">
            {{ nav.txtName }}
        </div>
    </div>
</template>


<style lang="less" scoped>
.navBox {
  width: 1050px;
  height: 40px;
  display: flex;
  position: absolute;
  top: 106px;
  left: 50%;
  transform: translateX(-50%);
  justify-content: space-between;
  z-index: 1;

  > .nav {
    width: 150px;
    height: 40px;
    line-height: 38px;
    text-align: center;
    background-image: url("@/assets/images/largeScreen/navNormal.png");
    background-size: 100% 100%;
    cursor: pointer;

    font-family: Source Han Sans CN, Source Han Sans CN, serif;
    //font-weight: bold;
    font-size: 18px;
    color: #FFFFFF;
  }

  > .nav.activeNav {
    background-image: url("@/assets/images/largeScreen/navActive.png");
  }
}
</style>
