<template>
  <div class="mx-auto w-3/4 p-4">
    <div class="mb-4">
      <NuxtLink
        :to="{ name: 'posts' }"
        class="inline-block px-3 py-2 text-xs border border-teal-700 rounded-md"
        >BACK</NuxtLink
      >
    </div>

    <div>
      <div class="mb-4">
        <input
          v-model="post.title"
          type="text"
          placeholder="title"
          class="border border-teal-400 p-4 rounded-md w-full"
        />
      </div>
      <div class="mb-4">
        <textarea
          v-model="post.body"
          placeholder="content"
          class="border border-teal-400 p-4 rounded-md w-full"
        />
      </div>

      <div class="mb-4">
        <!-- @click.prevent="storePost" -->
        <NuxtLink
          to="/posts"
          @click.prevent="createPost(post)"
          class="inline-block px-3 py-2 text-xs border border-teal-700 bg-teal-500 rounded-md text-white"
          >STORE</NuxtLink
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { api } from '~/shared/option'
import { defaultPost, type IPost } from '~/shared/types'

defineOptions({
  name: 'post_create',
})

definePageMeta({
  layout: 'post',
  middleware: 'create',
})

const post = reactive<IPost>({
  title: '',
  body: '',
})

const pending = ref<boolean>(false)

// создание поста - непосредественного в компоненте
const storePost = async () => {
  pending.value = true
  try {
    await $fetch(`${api.url}/posts`, {
      method: 'POST',
      // нормально работает с реактивными данными - он сам его преобразует и отправит
      body: post,
    })

    // чистим пост
    Object.assign(post, defaultPost)
  } catch (error) {
    console.log('error creating post', error)
  } finally {
    pending.value = false
  }
}

// создание поста через composables
const { createPost } = usePost()
</script>
<style scoped></style>
