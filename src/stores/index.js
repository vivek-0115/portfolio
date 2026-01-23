import { defineStore } from 'pinia'
import { ref } from "vue"

export const useMainStore = defineStore('main', {
  state: () => ({
    theme: "dark",
    baseApiUrl: ref("http://127.0.0.1:8000/api")
  }),

  actions: {
    toggleTheme() {
      this.theme = this.theme === "dark" ? "light" : "dark"
    }
  }
})
