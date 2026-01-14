export interface IPost {
  id?: string
  title: string
  body: string
}

export const defaultPost: IPost = {
  title: '',
  body: '',
}
