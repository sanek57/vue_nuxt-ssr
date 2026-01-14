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
          class="border border-teal-400 p-4 rounded-md w-full text-xs"
        />
      </div>
      <div class="mb-4">
        <textarea
          v-model="post.body"
          placeholder="content"
          class="border border-teal-400 p-4 rounded-md w-full text-xs"
        />
      </div>

      <div class="mb-4">
        <NuxtLink
          @click.prevent="updateByComposables(post)"
          to="/posts"
          class="inline-block px-3 py-2 text-xs border border-teal-700 bg-teal-500 rounded-md text-white"
          >UPDATE</NuxtLink
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { api } from '~/shared/option'
import { defaultPost, type IPost } from '~/shared/types'

defineOptions({
  name: 'post_edit',
})

definePageMeta({
  layout: 'post',
})

const route = useRoute()

// обновление поста непосредтсвенно в компоненте
// const { data: post } = await useFetch<IPost>(
//   `${api.url}/posts/${route.params.id}`,
//   {
//     default: () => defaultPost,
//   }
// )

const updatePost = async () => {
  try {
    const res = await $fetch(`${api.url}/posts/${route.params.id}`, {
      method: 'PUT',
      // если изначально не указан как reactive - то сами передаем значение
      body: post.value,
      onResponse: () => {
        console.log('update post success')
      },
    })
  } catch (error) {
    console.log('error updated post')
  }
}

// обновление поста через composables
const { updatePost: updateByComposables, getPostAndSaveState } = usePost()
const post = await getPostAndSaveState()

</script>
<style scoped></style>
