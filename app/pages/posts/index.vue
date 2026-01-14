<template>
  <div class="mx-auto w-3/4 p-4">
    POSTS PAGE
    <div class="mb-4 flex items-center gap-2">
      <NuxtLink
        :to="{ name: 'posts-create' }"
        class="inline-block px-3 py-2 text-xs border border-teal-700 rounded-md"
        >CREATE POST</NuxtLink
      >
      <a
        href=""
        @click="executePosts()"
        class="inline-block px-3 py-2 text-xs border border-teal-700 rounded-md"
        >LOAD</a
      >

      <NuxtLink
        :to="{ name: 'posts-another' }"
        class="inline-block px-3 py-2 text-xs border border-teal-700 rounded-md"
        >ANOTHER</NuxtLink
      >

      <span> status-posts : {{ statusPosts }} </span>
      <span> | pending-posts : {{ pendingPosts }} </span>
    </div>

    <div>
      <div v-if="pendingPosts" class="my-4 flex justify-center items-center">
        <div
          class="w-10 h-10 border-4 border-r-teal-400/30 border-l-teal-400/30 border-teal-400 rounded-full animate-spin"
        ></div>
      </div>
      <div
        v-else-if="errorPosts"
        class="my-4 flex flex-col gap-2 justify-center items-center"
      >
        <div
          class="w-10 h-10 border-4 border-r-red-400/30 border-l-red-400/30 border-red-400 rounded-full animate-spin"
        ></div>
        {{ errorPosts }}
      </div>
      <div v-else>
        <!-- v-for="post in postsState" -->
        <PostItem
          v-for="post in postsData"
          :key="post.id"
          :post="post"
          @delete-post="deletePostByComposables(post)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { api } from '~/shared/option'
import type { IPost } from '~/shared/types'

defineOptions({
  name: 'index_posts',
})

definePageMeta({
  layout: 'main',
})

const {$hello} = useNuxtApp()
$hello('Boris')

// перезатирает глобальные настройки SEO из файла nuxt.config.ts
useHead({
  title: 'My App',
  meta: [{ name: 'description', content: 'My amazing site.' }],
  bodyAttrs: {
    class: 'test',
  },
  //   script: [{ innerHTML: "console.log('Hello world')" }],
})

// --------  COMPOSABLES ----------

// выполнится как на сервере так и на клиенте
// const {hello} = useExample()
// hello()

// ------------------
// - получение постов и сохранение в глобальном стейте постов
// - удаление поста через composables - в глобальном стейте постов
const { getPosts, deletePost: deletePostByComposables, postsState } = usePost()

// -------- Варианты запросов --------

// 1. через $fetch
// - при SSR - будет дублирование запросов
//      - вначале на этапе саспенса(на сервере для рендера HTML)
//      - а потом на клиенте во время гидрации
// - тк нет кешировани результатов

// const postsData = await $fetch(api.url , {
//   onResponse: () => {
//     console.log('fetch posts')
//   },
// })

// ------------------

// 2. через useFetch
// - при SSR - НЕ будет дублирования запросов
//      - запрос выполняется только на сервере во время рендера HTML
//      - на клиенте данные берутся из кеша

// const {
//   data: postsData,
//   pending: pendingPosts,
//   status: statusPosts,
//   refresh,
//   execute: executePosts,
//   error: errorPosts,
// } = useFetch<IPost[]>(api.url + '/posts', {
//   // настройка ключа кеширования для исключения дедупликации запросов
//   key: api.baseKey,
//   onResponse: () => {
//     console.log('fetch posts by index')
//   },
//   //   immediate: false // для демострации работы execute
// })

// ------------------

// 3. через useFetch - с кастомный $fetch
// - при SSR - НЕ будет дублирование запросов
//      - запрос выполняется только на сервере во время рендера HTML
//      - на клиенте данные берутся из кеша
// - useFetch оборачивает вызов в useAsyncData

// const customFetch = $fetch.create({
//   baseURL: api.url ,
// })

// const { data: postsData } = await useFetch('/posts', {
//   $fetch: customFetch,
//   onResponse: () => {
//     console.log('fetch posts')
//   },
// })

// ------------------

// 4. через useLazyFetch
// при SSR - Nuxt не будет оджидать выполнение запроса на этапе саспенса
// - сразу передет по нужному маршруту
//    - страница отрисовывается - голый HTML
//    - данные постепенно приходят для отрисовки
// - выполнится на этапе гидрации на клиенте

// const {
//   data: postsData,
//   pending: pendingPosts,
//   status: statusPosts,
//   refresh,
//   execute: executePosts,
// } = useLazyFetch<IPost[]>(api.url + '/posts', {
//   onResponse: () => {
//     console.log('fetch posts on client - by lazy')
//   },
// })

// ------------------

// 5. через composables
// - запрос на стороне сервера уйдет - но ничего не отрисуется
//   - тк действие идет синхронно
//      - то Nuxt вместо ожидания получения данных (объекта) - положит туда Promise на этапе состовления HTML
// - пустота попадет в кеш
//    - на клиенте из кеша возьмутся пустые данные
//    - в следствии чего теряем реактивность и интеграцию с Nuxt

// решение - await getPosts()
//  - добавить await
// или убираем везде async/await и все будет работать

const {
  data: postsData,
  pending: pendingPosts,
  status: statusPosts,
  refresh,
  execute: executePosts,
  error: errorPosts,
} = await getPosts()

// --------  Методы ----------

// удаление поста в компоненте
const deletePost = async (post: IPost) => {
  try {
    const res = await $fetch(`${api.url}/posts/${post.id}`, {
      method: 'DELETE',
      onResponse: () => {
        console.log('post deleted success')
      },
    })

    // ручное обновление постов
    // postsData.value = postsData.value?.filter(item => item.id !== post.id)

    // через refresh
    await refresh()

    // через execute - тоже самоое что refresh - только другой смысл слова
    // await executePosts()
  } catch (error) {
    console.log('error deleted post')
  }
}
</script>
<style scoped></style>
