import { defineStore } from 'pinia'

const useAuthStore = defineStore('auth', {
  state: () => ({
    token: sessionStorage.getItem("token") || null,
    tokenData: JSON.parse(sessionStorage.getItem("tokenData")) || null,
  }),
  actions: {
    setToken({ token, token_type }) {
      this.token = token;
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("token_type", token_type || "Bearer");
    },
    setTokenData(tokenData) {
      this.tokenData = tokenData;
      sessionStorage.setItem("tokenData", JSON.stringify(tokenData)); // 持久化 tokenData
      console.log("state", this.$state);
    },
    clearToken() {
      this.token = null;
      this.tokenData = null;
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("token_type");
      sessionStorage.removeItem("tokenData");
    },
  },
  getters: {
    isAuthenticated: (state) => !!state.token,
    getTokenType: (state) => sessionStorage.getItem("token_type") || "Bearer",
  }
})

export default useAuthStore