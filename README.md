# $fetch & useFetch

## Варианты запросов

```ts
const getUrl = () => {
  return 'http://localhost:3002'
}
```

### 1. через $fetch

// - при SSR - будет дублирование запросов
// - вначале на этапе саспенса(на сервере для рендера HTML)
// - а потом на клиенте во время гидрации
// - тк нет кешировани результатов

```ts
const postsData = await $fetch(getUrl(), {
  onResponse: () => {
    console.log('fetch posts')
  },
})
```

---

### 2. через useFetch

// - при SSR - НЕ будет дублирования запросов
// - запрос выполняется только на сервере во время рендера HTML
// - на клиенте данные берутся из кеша

```ts
const { data: postsData } = useFetch<IPost[]>(getUrl() + '/posts', {
  onResponse: () => {
    console.log('fetch posts')
  },
})
```

---

### 3. через useFetch - с кастомный $fetch

// - при SSR - НЕ будет дублирование запросов
// - запрос выполняется только на сервере во время рендера HTML
// - на клиенте данные берутся из кеша
// - useFetch оборачивает вызов в useAsyncData

```ts
const customFetch = $fetch.create({
  baseURL: getUrl(),
})
```

```ts
const { data: postsData } = await useFetch('/posts', {
  $fetch: customFetch,
  onResponse: () => {
    console.log('fetch posts')
  },
})
```

---

### 4. через useLazyFetch

// при SSR - Nuxt не будет оджидать выполнение запроса на этапе саспенса
// - сразу передет по нужному маршруту
// - страница отрисовывается - голый HTML
// - данные постепенно приходят для отрисовки
// - выполнится на этапе гидрации на клиенте

```ts
const {
  data: postsData,
  pending: pendingPosts,
  status: statusPosts,
  refresh,
  execute: executePosts,
} = useLazyFetch<IPost[]>(api.url + '/posts', {
  onResponse: () => {
    console.log('fetch posts on client - by lazy')
  },
})
```

---

### 5. через composables

// - запрос на стороне сервера уйдет - но ничего не отрисуется
// - тк действие идет синхронно
// - то Nuxt вместо ожидания получения данных (объекта) - положит туда Promise на этапе состовления HTML
// - пустота попадет в кеш
// - на клиенте из кеша возьмутся пустые данные
// - в следствии чего теряем реактивность и интеграцию с Nuxt

// решение - await getPosts()
// - добавить await
// или убираем везде async/await и все будет работать

// composables

```ts
export const usePost = () => {
  const route = useRoute()

  // в таком исполнении возврашаемые данные
  //  - не реактивные при использовании SSR !!!
  //  - могут быть реактивными если запрос еще не завершен
  //  - при успешном завершении запроса - data - становится обычным значением

  // используем async/await - то тогда при выполнении функции
  // будет возвращаться Promise - который надо ожидать
  // const {} = await getPosts()
  const getPosts = async () => {
    return await useFetch<IPost[]>(`${api.url}/posts`, {
      onResponse: () => {
        console.log('fetch posts in composables')
      },
    })
  }

  // Без async/await — самый правильный и рекомендуемый (Nuxt-way)
  // const {} = getPost()
  const getPost = () =>
    useFetch<IPost[]>(`${api.url}/posts/${route.params.id}`, {
      onResponse: () => {
        console.log('fetch post in composables')
      },
    })

  
  // ----------

  // автоматический вызов функции на получени постов
  const { data: posts } = useFetch<IPost[]>(`${api.url}/posts`, {
    key: 'posts',
    onResponse: () => {
      console.log('fetch posts in composables')
    },
  })

  return {
    getPosts,
    getPost,
    posts,
  }
}
```

---

// использования

```ts
const {
  data: postsData,
  pending: pendingPosts,
  status: statusPosts,
  refresh,
  execute: executePosts,
  error: errorPosts,
} = await getPosts()
```
