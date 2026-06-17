export interface ReduxState<T> {
  params?: any,
  data?: T,
  currentRequestId: string,
  loading: boolean,
  error: any
}
export const InitialState: ReduxState<any> = {
    currentRequestId: "",
    loading: false,
    error: undefined
}
