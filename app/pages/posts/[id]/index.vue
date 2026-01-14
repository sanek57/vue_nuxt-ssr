<template>
  <div class="mx-auto w-3/4 p-4">
    <div class="mb-4">
      <NuxtLink
        to="/posts"
        class="inline-block px-3 py-2 text-xs border border-teal-700 rounded-md"
        >BACK</NuxtLink
      >
    </div>

    <div class="bg-white w-full p-4 border border-gray-200 rounded-md mb-2">
      <h3 class="mb-2 text-lg text-gray-700">Post title - {{ post?.title }}</h3>

      <p class="text-xs text-gray-500">Post content - {{ post?.body }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { api } from '~/shared/option'
import type { IPost } from '~/shared/types'

defineOptions({
  name: 'show',
})

definePageMeta({
  layout: 'post',
})

// ----------------------
// Способы получения поста

// 1. напрямую в компоненте
const route = useRoute()

const { data: post } = useFetch<IPost>(
  `${api.url}/posts/${route.params.id}`,
  {
    onResponse: () => {
      console.log('fetch post by id', route.params.id)
    },
  }
)

// 2. через composables
// const { getPost } = usePost()

// Без async/await — самый правильный и рекомендуемый (Nuxt-way)
// const { data: post } = getPost()
</script>
<style scoped></style>
