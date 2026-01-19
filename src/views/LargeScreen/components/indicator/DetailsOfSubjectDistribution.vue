<script>
export default {
  name: "DetailsOfSubjectDistribution"
}
</script>

<script setup>
import {Close} from "@element-plus/icons-vue";
import img from "@/assets/images/预览图片占位.png";
import {getFontSize} from "@/utils/em.js";
import rightIcon from "@/assets/images/largeScreen/rightIcon.png"

const emits = defineEmits(['close', 'typeButtonClick'])
const props = defineProps({
  info: {
    type: Object,
    default: () => ({
      title: "某某范园",
      img: img,
      typeName: "综合性园区",
      types: [
        {
          txt: "高原蔬菜种植",
          state: 1
        },
        {
          txt: "休闲文化",
          state: 2
        }],
      contentTxt: "园区以高原蔬菜种植为主导，建有 184 个大棚、437 亩集中连片种植基地，种植西葫芦、辣椒、甜椒等几十个品种的高原蔬菜水果，融合生态牦牛养殖、中藏药种植、休闲旅游等一二三产，获四川省五星级现代农业园区、省级龙头企业等称号，是省农科院、川农大科研基地及甘孜州六大蔬菜保供基地之一。​\n" +
        "通过 “飞地模式” 带动 52 个村，累计支付劳务 3343 万元、分红 931.73 万元、土地租金 397 万元，2024 年实现总产值 8013 万元，助力乡村振兴。"
    })
  }
})

const closeFn = () => {
  emits("close")
}

const typeButtonClick = () => {
  emits("typeButtonClick");
}
</script>
<template>
    <div class="detailsOfSubjectDistribution">
        <div class="header">
            <span>
            {{ info.subject_name || info.title }}
            </span>
            <el-icon :size="getFontSize(20)" style="cursor: pointer" @click="closeFn">
                <Close/>
            </el-icon>
        </div>
        <div class="contentBox">
            <div class="browseImgBox">
                <img class="browseImg" :src="info.img || info.cover_image" alt="">
            </div>
            <div class="typesBox">
                <div class="title">综合园区</div>
                <div class="typeButtons">
                    <div class="button type1"
                    >{{ info.park_type }}
                    </div>
                    <!--                    <div class="button type2">休闲文旅</div>-->
                </div>
            </div>
            <div class="contentTxt thin-scrollbar">
                {{
                info.contentTxt || info.description
                }}
            </div>
            <div class="buttonBox">
                <div class="button" @click="typeButtonClick">
                    <span>查看详情</span>
                    <img :src="rightIcon" alt="">
                </div>
            </div>
        </div>
    </div>
</template>


<style scoped>
.detailsOfSubjectDistribution {
    width: 378px;
    height: 460px;
    position: absolute;
    color: white;
    top: 120px;
    left: 0;
    padding: 16px;
    background: rgba(3, 10, 55, 0.8);
    border-radius: 20px;
    border: 1px solid rgba(153, 153, 153, 0.5);
    box-shadow: inset -1px 0 8px 0 #0A64EA, inset 1px 0 2px 2px #6912F8, inset 0 1px 8px 0 #19D9FF;
    display: flex;
    flex-direction: column;
    align-content: flex-start;

    > .header {
        font-family: Source Han Sans CN, Source Han Sans CN, serif;
        font-weight: bold;
        font-size: 18px;
        color: #FFFFFF;
        padding: 2px 0 10px 0;
        width: 100%;
        height: 32px;
        display: flex;
        justify-content: space-between;
    }


    > .contentBox {
        width: 100%;
        flex: 1;

        > .browseImgBox {
            width: 100%;
            height: 186px;

            > .browseImg {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
        }

        > .typesBox {
            width: 100%;
            height: 24px;
            display: flex;
            justify-content: space-between;
            margin: 10px 0 10px 0;

            > .title {
                font-family: Source Han Sans CN, Source Han Sans CN, serif;
                font-weight: bold;
                font-size: 16px;
                color: #FFFFFF;
            }

            > .typeButtons {
                display: flex;
                height: 24px;

                > .button:not(:last-child) {
                    margin-right: 6px;
                }

                > .button {
                    height: 100%;
                    font-family: PingFang SC, PingFang SC, serif;
                    font-weight: 400;
                    font-size: 12px;
                    color: #FFFFFF;
                    padding: 0 6px 0 6px;
                    border-radius: 3px 3px 3px 3px;
                    cursor: pointer;
                    line-height: 24px;
                }

                > .type1 {
                    background: #08C261;
                }

                > .type2 {
                    background: #1A66FF;
                }
            }
        }

        > .contentTxt {
            width: 100%;
            height: calc(100% - 186px - 24px - 20px - 20px);
            font-family: Source Han Sans CN, Source Han Sans CN, serif;
            font-weight: 400;
            font-size: 12px;
            color: #FFFFFF;
            overflow-y: auto;
            text-indent: 2em;
            line-height: 18px;
        }


        > .buttonBox {
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: flex-end;


            > .button {
                height: 20px;
                cursor: pointer;
                font-size: 12px;
                display: flex;
                align-items: center;
                justify-content: flex-end;
                color: rgba(35, 98, 237, 1);

                img {
                    height: 26px;
                    width: 16px;
                }
            }
        }
    }

}
</style>
