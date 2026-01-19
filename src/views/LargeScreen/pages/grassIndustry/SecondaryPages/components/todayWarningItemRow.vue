<script>
export default {
  name: "todayWarningItemRow"
}
</script>

<script setup>
import lightning from "@/assets/images/largeScreen/indicator/lightning.png"
import dayjs from 'dayjs';

defineProps({
  list: {
    type: Array,
    default: () => ([
      {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      },
      {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      },
      {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      },

      {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      }, {
        message: "XXXX位置环境气象站离线异常",
        time: "2025-03-21"
      },
    ])
  }
})
</script>
<template>
    <div class="box thin-scrollbar">
        <div class="warningItemRow" v-for="item in list">
            <div class="leftBox">
                <img :src="lightning" alt="">
                {{ item.message }}
            </div>
            <div class="rightBox">
                {{ dayjs(item.time).format('YYYY-MM-DD HH:mm') }}
            </div>
        </div>
    </div>
</template>


<style scoped>
.box {
    width: 100%;
    height: 100%;
    padding-top: 10px;
    overflow-y: auto;

    > .warningItemRow {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        width: 100%;
        border-bottom: 2px rgba(29, 95, 247, 0.4) solid;
        padding-bottom: 4px;
        margin-bottom: 4px;

        > .leftBox {
            font-family: Source Han Sans CN, Source Han Sans CN, serif;
            font-weight: 400;
            font-size: 14px;
            color: #E83F24;
            text-align: left;
            flex: 1;
            padding-right: 5px;

            > img {
                width: 13px;
                height: 16px;
                padding-right: 10px;
            }
        }

        > .rightBox {
            font-family: Source Han Sans CN, Source Han Sans CN, serif;
            font-weight: 400;
            font-size: 14px;
            color: #fff;
            text-align: left;
            width:6.2vw;
        }
    }
}
</style>
