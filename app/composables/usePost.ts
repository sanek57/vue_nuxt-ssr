import { api } from '~/shared/option'
import { defaultPost, type IPost } from '~/shared/types'

export const usePost = () => {
  const postsState = useState<IPost[] | undefined>('posts', () => undefined)
  const postState = useState<IPost>('post', () => defaultPost)

  // ----------

  const route = useRoute()

  // ----------

  // в таком исполнении возврашаемые данные
  //  - не реактивные при использовании SSR !!!
  //  - могут быть реактивными если запрос еще не завершен
  //  - при успешном завершении запроса - data - становится обычным значением

  // используем async/await - то тогда при выполнении функции
  // будет возвращаться Promise - который надо ожидать
  // const {} = await getPosts()
  const getPosts = async () =>
    await useFetch<IPost[]>(`${api.url}/posts`, {
      onResponse: () => {
        console.log('fetch posts in composables')
      },
    })

  // получение постов и сохранение в глобальном стейте постов
  const getPostsAndSaveState = async () => {
    const response = await useFetch<IPost[]>(`${api.url}/posts`, {
      onResponse: () => {
        console.log('fetch posts in composables')
      },
    })

    // если не возвращать посты а только делать им присваивание - то когда мы будем итерировать по postsState нам надо будет обращаться к его .value
    postsState.value = response.data.value

    return postsState
  }

  // Без async/await — самый правильный и рекомендуемый (Nuxt-way)
  // const {} = getPost()
  const getPost = () =>
    useFetch<IPost>(`${api.url}/posts/${route.params.id}`, {
      onResponse: () => {
        console.log('fetch post in composables')
      },
    })

  // получение поста и сохранение его в глобальном стейте поста
  const getPostAndSaveState = async () => {
    const response = await useFetch<IPost>(
      `${api.url}/posts/${route.params.id}`,
      {
        onResponse: () => {
          console.log('fetch post in composables')
        },
      }
    )

    postState.value = response.data.value

    return postState
  }

  // ----------

  const createPost = async (post: IPost) => {
    try {
      await $fetch(`${api.url}/posts`, {
        method: 'POST',
        // нормально работает с реактивными данными - он сам его преобразует и отправит
        body: post,
        onResponse: () => {
          console.log('create post in composables')
        },
      })

      Object.assign(post, defaultPost)
    } catch (error) {
      console.log('error creating post', error)
    } finally {
    }
  }

  const updatePost = async (post: IPost) => {
    try {
      const res = await $fetch(`${api.url}/posts/${route.params.id}`, {
        method: 'PUT',
        // если изначально не указан как reactive - то сами передаем значение
        body: post,
        onResponse: () => {
          console.log('update post success in composables')
        },
      })
    } catch (error) {
      console.log('error updated post')
    }
  }

  const deletePost = async (post: IPost) => {
    try {
      const res = await $fetch(`${api.url}/posts/${post.id}`, {
        method: 'DELETE',
        onResponse: () => {
          console.log('post deleted success in composables')
        },
      })

      // ручное обновление - глобального стейта постов
      postsState.value = postsState.value?.filter(item => item.id !== post.id)
    } catch (error) {
      console.log('error deleted post')
    }
  }

  // ----------

  // автоматический вызов функции на получени постов
  // const { data: posts } = useFetch<IPost[]>(`${api.url}/posts`, {
  //   key: 'posts',
  //   onResponse: () => {
  //     console.log('fetch posts in composables')
  //   },
  // })

  return {
    createPost,
    updatePost,
    deletePost,
    getPosts,
    getPost,
    getPostAndSaveState,
    getPostsAndSaveState,
    postsState,
  }
}
