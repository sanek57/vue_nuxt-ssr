// только где мы указали его вызов через defineMetaPage
export default defineNuxtRouteMiddleware((to, from) => {
  const isAuth = false

  if (!isAuth) {
    console.log('Доступ запрещен')
    return abortNavigation('Доступ запрещен')
  }
})
