<template>
  <div class="mx-auto w-3/4 p-4">
    ANOTHER PAGE
    <div class="mb-4 flex items-center gap-2">
      <NuxtLink
        :to="{ name: 'posts' }"
        class="inline-block px-3 py-2 text-xs border border-teal-700 rounded-md"
        >POSTS</NuxtLink
      >

      <span> status-posts : {{ statusPosts }} </span>
      <span> | pending-posts : {{ pendingPosts }} </span>
    </div>

    <div v-if="pendingPosts" class="my-4 flex justify-center items-center">
      <div
        class="w-10 h-10 border-4 border-r-teal-400/30 border-l-teal-400/30 border-teal-400 rounded-full animate-spin"
      ></div>
    </div>
    <div v-else>
      <PostItem
        v-for="post in postsData"
        :key="post.id"
        :post="post"
        @delete-post="deletePost"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { api } from '~/shared/option'
import type { IPost } from '~/shared/types'

defineOptions({
  name: 'another',
})

definePageMeta({
  layout: 'main',
})

const {
  data: postsData,
  pending: pendingPosts,
  status: statusPosts,
} = useFetch<IPost[]>(api.url + '/posts', {
  // настройка ключа кеширования для исключения дедупликации запросов
  key: api.baseKey,
  onResponse: () => {
    console.log('fetch posts by another')
  },
})

const deletePost = async (post: IPost) => {
  try {
    const res = await $fetch(`${api.url}/posts/${post.id}`, {
      method: 'DELETE',
      onResponse: () => {
        console.log('post deleted success')
      },
    })
  } catch (error) {
    console.log('error deleted post')
  }
}
</script>
<style scoped></style>
