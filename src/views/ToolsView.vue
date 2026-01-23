<template>
  <section class="border-ob">
    <div class="container mx-auto border-lr flex flex-col">

      <div class="border-ob py-10 md:py-12 px-6 md:px-8">

        <p class=" py-4" style="color: var(--primary-blue);">Tools</p>
        <p class="text-3xl font-medium">How I’ve Used Tools to Power & Support My Workflow</p>

      </div>

      <div class="px-8 py-4">

        <div class="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
          <router-link v-for="topic in topics" :key="topic.slug" :to="`/tools/${topic.slug}`"
            class="px-4 py-3 border-all">

            <div class="flex flex-row gap-2">

              <Icon :icon="topic.icon" class="text-2xl" />

              <h3 class="text-lg font-semibold mb-2">
                {{ topic.title }}
              </h3>

            </div>

            <p class="text-sm text-gray-600 dark:text-gray-400">
              {{ topic.desc }}
            </p>

            <span class="inline-block mt-4 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {{ topic.tech }}
            </span>
          </router-link>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { Icon } from '@iconify/vue'
const topics = [
  {
    icon: 'mdi:bank',
    title: 'Interest Calculator',
    slug: 'interest-calculator',
    desc: 'Calculates interest and generates summary or detailed reports.',
    tech: 'FastAPI · Report Generation · Downloadable'
  },
]
</script>