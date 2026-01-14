export const useExample = () => {

    // выполниться как на сервере так и на клиенте
  const hello = () => {
    console.log('hello')
  }
  return {
    hello,
  }
}
