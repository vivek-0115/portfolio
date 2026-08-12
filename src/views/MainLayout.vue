<script setup>
import { RouterView } from "vue-router";
import { useMainStore } from "../stores/index.js";

import { SunIcon, MoonIcon, Bars3Icon, XMarkIcon } from "@heroicons/vue/24/outline";
import { ref, onMounted, onBeforeUnmount } from "vue";

import Home from "../views/HomeView.vue";
import About from "../views/AboutView.vue";
import Skill from "../views/SkillView.vue";
import Project from "../views/ProjectView.vue";
import Experience from "../views/ExperienceView.vue";
import Achievement from "../views/AchievementView.vue";
import Tools from "../views/ToolsView.vue";
import Contact from "../views/ContactView.vue";

import Footer from "../components/Footer.vue";

const store = useMainStore();

const isOpen = ref(false);
const theme = ref("light");

const toggleTheme = (value) => {
  theme.value = value;
  const html = document.documentElement;

  if (value === "dark") {
    html.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    html.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
};

let systemMedia

const onSystemThemeChange = (event) => {
  if (localStorage.getItem("theme")) return
  theme.value = event.matches ? "dark" : "light"
  toggleTheme(theme.value)
}

onMounted(() => {
  systemMedia = window.matchMedia("(prefers-color-scheme: dark)")

  const saved = localStorage.getItem("theme")
  theme.value = saved || (systemMedia.matches ? "dark" : "light")
  toggleTheme(theme.value)

  systemMedia.addEventListener("change", onSystemThemeChange)
})

onBeforeUnmount(() => {
  systemMedia?.removeEventListener("change", onSystemThemeChange)
})
</script>

<template>
  <div class="grid grid-cols-1">
    <!-- NAVBAR -->
    <section class="border-tb sticky top-0 z-50 backdrop-blur-md">
      <nav class="container mx-auto border-lr p-2 md:px-8 md:py-4 flex items-center justify-between relative">
        <div class="text-3xl md:text-4xl font-bold bonheur-royale-regular text-blue-600 dark:text-blue-500">
          Bytes Code
        </div>

        <div class="hidden md:flex flex-col md:flex-row bg-transparent gap-0">
          <a href="/#home" class="border-nav-hover px-4 py-2">Home</a>
          <a href="/#about" class="border-nav-hover px-4 py-2">About</a>
          <a href="/#skills" class="border-nav-hover px-4 py-2">Skills</a>
          <a href="/#projects" class="border-nav-hover px-4 py-2">Projects</a>
          <a href="/#experience" class="border-nav-hover px-4 py-2">Experience</a>
          <a href="/#achievements" class="border-nav-hover px-4 py-2">Achievements</a>
          <a href="/#tools" class="border-nav-hover px-4 py-2">Tools</a>
        </div>

        <div class="flex items-center gap-0.5">
          <div class="relative group">
            <button
              class="p-2 border-all border-hover"
              @click="toggleTheme(theme === 'light' ? 'dark' : 'light')"
            >
              <component :is="theme === 'light' ? SunIcon : MoonIcon" class="w-6 h-6" />
            </button>

            <div class="absolute right-0 shadow-md backdrop-blur-lg invisible group-hover:visible transition-all duration-200 mt-1">
              <button class="p-2 border-all border-hover" @click="toggleTheme('light')">
                <SunIcon class="w-6 h-6" />
              </button>
              <button class="p-2 border-all border-hover mt-1" @click="toggleTheme('dark')">
                <MoonIcon class="w-6 h-6" />
              </button>
            </div>
          </div>

          <a href="/#contact" class="border-all p-2 border-hover">Contact</a>

          <button @click="isOpen = true" class="md:hidden p-2 border-all border-hover">
            <Bars3Icon class="w-6 h-6" />
          </button>
        </div>
      </nav>
    </section>

    <!-- Mobile Drawer -->
    <transition name="slide-left">
      <div v-if="isOpen" class="fixed inset-0 z-50 md:hidden">
        <button class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="isOpen = false"></button>

        <aside class="relative w-72 max-w-[84vw] h-full bg-white/18 dark:bg-gray-900/18 backdrop-blur-md border-r border-white/10 p-6 shadow-xl flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold">Menu</h3>
            <button class="p-2 border-all border-hover" @click="isOpen = false">
              <XMarkIcon class="w-6 h-6" />
            </button>
          </div>

          <nav class="flex flex-col gap-2 mt-2">
            <a href="/#home" class="border-nav-hover px-4 py-2" @click="isOpen = false">Home</a>
            <a href="/#about" class="border-nav-hover px-4 py-2" @click="isOpen = false">About</a>
            <a href="/#skills" class="border-nav-hover px-4 py-2" @click="isOpen = false">Skills</a>
            <a href="/#projects" class="border-nav-hover px-4 py-2" @click="isOpen = false">Projects</a>
            <a href="/#experience" class="border-nav-hover px-4 py-2" @click="isOpen = false">Experience</a>
            <a href="/#achievements" class="border-nav-hover px-4 py-2" @click="isOpen = false">Achievements</a>
            <a href="/#tools" class="border-nav-hover px-4 py-2" @click="isOpen = false">Tools</a>
            <a href="/#contact" class="border-nav-hover px-4 py-2" @click="isOpen = false">Contact</a>
          </nav>

          <div class="mt-auto text-sm opacity-80">© Bytes Code</div>
        </aside>
      </div>
    </transition>

    <!-- MAIN CONTENT -->
    <main>
      <!-- If route is "/" show portfolio sections -->
      <div v-if="$route.path === '/'">
        <section id="home"><Home /></section>
        <section id="about"><About /></section>
        <section id="skills"><Skill /></section>
        <section id="projects"><Project /></section>
        <section id="experience"><Experience /></section>
        <section id="achievements"><Achievement /></section>
        <section id="tools"><Tools /></section>
        <section id="contact"><Contact /></section>
        <Footer />
      </div>

      <!-- Otherwise show tool pages under navbar -->
      <RouterView v-else />
    </main>
  </div>
</template>

<style scoped>
.slide-left-enter-active,
.slide-left-leave-active {
  transition: transform 0.28s cubic-bezier(.2,.8,.2,1), opacity 0.2s ease;
}
.slide-left-enter-from {
  transform: translateX(-100%);
  opacity: 0;
}
.slide-left-enter-to {
  transform: translateX(0%);
  opacity: 1;
}
.slide-left-leave-from {
  transform: translateX(0%);
  opacity: 1;
}
.slide-left-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}
</style>
