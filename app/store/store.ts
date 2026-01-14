import { api } from '~/shared/option'
import type { IPost } from '~/shared/types'

interface IPostsStoreInitial {
  posts: IPost[] | undefined
  post: IPost | undefined
}

const initialState: IPostsStoreInitial = {
  posts: [],
  post: undefined,
}

// Вариант Option хранилища
export const usePostsStore = defineStore('storePosts', {
  state: () => initialState,
  getters: {
    getPosts: (state): IPost[] | undefined => state.posts,
    getPost:
      state =>
      (post: IPost): IPost | undefined =>
        state.posts.find(p => p.id === post.id),
  },
  actions: {
    addPost: (post: IPost) => {
      this.posts.push(post)
    },
    async getPosts() {
      try {
        const response = await useFetch<IPost[]>(`${api.url}/posts`)
        this.posts = response.data.value

        // возврашаем объект useFetch - чтобы можно было использовать

        // refresh / execute / status / pending ...
        // ну или плодим дополнительные методы в состоянии
        // здесь после выполнения - делаем им присваивание и потом вызываем через action
        // this._executePosts = response.execute

        return response
      } catch (error) {
        console.error('Error fetching posts:', error)
      }
    },
    async getPost(postId: number) {
      try {
        const response = await useFetch<IPost>(`${api.url}/posts/${postId}`)
        this.post = response.data.value
      } catch (error) {
        console.error('Error fetching post:', error)
      }
    },
    async createPost() {
      try {
        const response = await useFetch<IPost>(`${api.url}/posts`, {
          method: 'POST',
          body: this.post,
        })
      } catch (error) {}
    },
    async updatePost() {
      try {
        const response = await useFetch<IPost>(
          `${api.url}/posts/${this.post?.id}`,
          {
            method: 'PUT',
            body: this.post,
          }
        )
      } catch (error) {}
    },
    async deletePost(post: IPost) {
      try {
        await $fetch(`${api.url}/posts/${post.id}`, {
          method: 'DELETE',
        })

        this.posts = this.posts.filter(p => p.id !== post.id)
      } catch (error) {}
    },
  },
})

// Вариант Setup-хранилища
const postsState = defineStore('store-setup', () => {
  const posts = ref<IPost[] | []>([])

  const addPost = (post: IPost) => {}
  const deletePost = (post: IPost) => {}
  const updatePost = (post: IPost) => {}

  return { posts, addPost, updatePost, deletePost }
})
