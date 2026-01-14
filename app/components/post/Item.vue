<template>
  <div class="bg-white w-full p-2 pb-0 border border-gray-200 rounded-md mb-2">
    <div class="border-b pb-2">
      <NuxtLink :to="{ name: 'posts-id', params: { id: post.id } }">
        <h3 class="mb-2 text-lg text-gray-700">
          Post title - {{ post.title }}
        </h3>
      </NuxtLink>
      <p class="text-xs text-gray-500">Post content - {{ post.body }}</p>
    </div>
    <div class="flex items-center justify-between p-2">
      <div>
        <NuxtLink
          :to="{
            name: 'posts-id-edit',
            params: {
              id: post.id,
            },
          }"
        >
          <span class="border border-teal-200 px-3 py-1 rounded-md">
            Edit
          </span>
        </NuxtLink>
      </div>

      <div>
        <a @click.prevent="$emit('deletePost', post)" href="">
          <span class="border border-red-200 px-3 py-1 rounded-md">
            Delete
          </span>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IPost } from '~/shared/types'

defineOptions({
  name: 'item_post',
})

const props = defineProps<{
  post: IPost
}>()

const emit = defineEmits<{
  deletePost: [post: IPost]
}>()

</script>
<style scoped></style>
