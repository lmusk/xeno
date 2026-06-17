export interface Paginate<T> {
  total: number;
  page: number;
  totalPages: number;
  pageSize: number;
  data: T[];
}

export function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
