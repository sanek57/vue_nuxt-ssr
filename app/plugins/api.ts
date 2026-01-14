export default defineNuxtPlugin(nuxtApp => {
  // пример провайда на все приложение - получить можем в любой точке приложения
  // const {$hello} = useNuxtApp()

  nuxtApp.provide('hello', <T>(arg: T) => {
    console.log(arg)
  })

  // Пример собственного плагина для axios
  //   const api = axios.create({
  //     baseUrl: '',
  //   })

  //   const getPosts = () => {
  //     return useAsyncData(async () => {
  //       try {
  //         const response = await api.get('/posts')
  //         return response.data
  //       } catch (error) {
  //         console.log(error)
  //       }
  //     })
  //   }
  
})
