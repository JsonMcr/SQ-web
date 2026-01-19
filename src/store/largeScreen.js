import {defineStore} from "pinia";

export const hideVideoObj = {
  fn: () => {
  }
}
// 定义容器
export const largeScreenStore = defineStore("largeScreenStore", {
  state: () => (
    {
      isLoveThinkShow: false,
      isShowSecondaryPage: true,// 当展示二级页面的时候需要隐藏一些东西
      //   用于存储点击了视频的鼠标位置
      clientXY: [0, 0],
      //   放大之后的  video
      EnlargeVideoShow: false,
      //   视频链接
      EnlargeVideoURL: ""
    }
  ),
  getters: {},
  actions: {
    changeLoveThinkShow(show) {
      this.isLoveThinkShow = show;
    },
    changeShowSecondaryPage(show) {
      this.isShowSecondaryPage = show;
    },
    setClientXY([x, y]) {
      this.clientXY[0] = x;
      this.clientXY[1] = y;
    },
    changeEnlargeVideo(show) {
      this.EnlargeVideoShow = show;
    },
    setEnlargeVideoURL(url) {
      this.EnlargeVideoURL = url;
    }
  }
})

