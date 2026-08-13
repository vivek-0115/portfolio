<script setup>
import { RouterView, useRoute } from "vue-router";
import { useMainStore } from "../stores/index.js";

import { SunIcon, MoonIcon, Bars3Icon, XMarkIcon } from "@heroicons/vue/24/outline";
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from "vue";

import Home from "../views/HomeView.vue";
import About from "../views/AboutView.vue";
import Skill from "../views/SkillView.vue";
import Project from "../views/ProjectView.vue";
import Experience from "../views/ExperienceView.vue";
import Achievement from "../views/AchievementView.vue";
import Tools from "../views/ToolsView.vue";
import Contact from "../views/ContactView.vue";

import Footer from "../components/Footer.vue";
import ParticleField from "../components/ParticleField.vue";

const store = useMainStore();
const route = useRoute();

const isOpen = ref(false);
const theme = ref("light");
const scrollProgress = ref(0);
const activeSection = ref("home");

const navLinksRef = ref(null);
const indicatorLeft = ref(0);
const indicatorWidth = ref(0);
const indicatorVisible = ref(false);

const navItems = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "achievements", label: "Achievements", href: "/#achievements" },
  { id: "tools", label: "Tools", href: "/#tools" },
];

const sectionIds = [...navItems.map((n) => n.id), "contact"];

const updateIndicator = () => {
  const container = navLinksRef.value;
  if (!container) return;
  const link = container.querySelector(`a[href="/#${activeSection.value}"]`);
  if (!link) {
    indicatorVisible.value = false;
    return;
  }
  indicatorLeft.value = link.offsetLeft;
  indicatorWidth.value = link.offsetWidth;
  indicatorVisible.value = true;
};

const onScroll = () => {
  const doc = document.documentElement;
  const max = doc.scrollHeight - doc.clientHeight;
  scrollProgress.value = max > 0 ? (doc.scrollTop / max) * 100 : 0;

  if (!document.getElementById("home")) return;
  const offset = 130;
  let current = sectionIds[0];
  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top - offset <= 0) {
      current = id;
    }
  }
  if (doc.scrollTop + doc.clientHeight >= doc.scrollHeight - 4) {
    current = sectionIds[sectionIds.length - 1];
  }
  if (current !== activeSection.value) {
    activeSection.value = current;
  }
  updateIndicator();
};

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

  window.addEventListener("scroll", onScroll, { passive: true })
  window.addEventListener("resize", updateIndicator)
  onScroll()
  nextTick(updateIndicator)
})

watch(
  () => route.path,
  () => nextTick(updateIndicator)
)

onBeforeUnmount(() => {
  systemMedia?.removeEventListener("change", onSystemThemeChange)
  window.removeEventListener("scroll", onScroll)
  window.removeEventListener("resize", updateIndicator)
})
</script>

<template>
  <div class="relative z-10 grid grid-cols-1">
    <ParticleField />

    <!-- SCROLL PROGRESS -->
    <div class="fixed top-0 left-0 right-0 h-0.5 z-[60] pointer-events-none" aria-hidden="true">
      <div
        class="h-full bg-gradient-to-r from-blue-700 via-blue-500 to-sky-400 shadow-[0_0_8px_rgba(59,130,246,0.7)]"
        :style="{ width: `${scrollProgress}%` }"
      ></div>
    </div>

    <!-- NAVBAR -->
    <section class="border-tb sticky top-0 z-50 backdrop-blur-md bg-white/55 dark:bg-black/50">
      <nav class="container mx-auto border-lr p-2 md:px-8 md:py-4 flex items-center justify-between relative">
        <div class="text-2xl sm:text-3xl md:text-4xl font-bold bonheur-royale-regular text-blue-600 dark:text-blue-500 truncate">
          Bytes Code
        </div>

        <div ref="navLinksRef" class="hidden md:flex flex-col md:flex-row bg-transparent gap-0 relative">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="item.href"
            class="px-4 py-2 nav-tab"
            :class="{ 'nav-tab--active': activeSection === item.id }"
          >{{ item.label }}</a>
          <span
            class="nav-indicator"
            :class="{ 'nav-indicator--show': indicatorVisible }"
            :style="{ transform: `translateX(${indicatorLeft}px)`, width: indicatorWidth + 'px' }"
          ></span>
        </div>

        <div class="flex items-center gap-1">
          <button
            class="p-2 border-all border-hover"
            :aria-label="theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'"
            @click="toggleTheme(theme === 'light' ? 'dark' : 'light')"
          >
            <component :is="theme === 'light' ? SunIcon : MoonIcon" class="w-6 h-6" />
          </button>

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
            <a
              v-for="item in navItems"
              :key="item.id"
              :href="item.href"
              class="px-4 py-2 nav-tab"
              :class="{ 'nav-tab--active': activeSection === item.id }"
              @click="isOpen = false"
            >{{ item.label }}</a>
            <a
              href="/#contact"
              class="border-nav-hover px-4 py-2 nav-tab"
              :class="{ 'nav-tab--active': activeSection === 'contact' }"
              @click="isOpen = false"
            >Contact</a>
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
/* ===== NAV ACTIVE TAB + SLIDING UNDERLINE ===== */
.nav-tab {
  position: relative;
  border-radius: 8px;
  transition: color 0.25s ease, background-color 0.25s ease;
}

.nav-tab:hover {
  color: #2563eb;
  background-color: rgba(37, 99, 235, 0.08);
}

.dark .nav-tab:hover {
  color: #93c5fd;
  background-color: rgba(147, 197, 253, 0.12);
}

.nav-tab--active {
  color: #2563eb;
}

.dark .nav-tab--active {
  color: #93c5fd;
}

.nav-indicator {
  position: absolute;
  bottom: 6px;
  left: 0;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, #3b82f6, #0ea5e9);
  opacity: 0;
  transform: translateX(0);
  transition:
    transform 0.35s cubic-bezier(0.4, 0, 0.2, 1),
    width 0.35s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.25s ease;
  pointer-events: none;
}

.nav-indicator--show {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .nav-indicator {
    transition: opacity 0.25s ease;
  }
}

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
