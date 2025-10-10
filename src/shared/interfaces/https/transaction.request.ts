export interface CreateTransactionInterface {
  description: string;
  typeId: number;
  categoryId: number;
  value: number;
}

export interface ListTransactionParams {
  page: number;
  perPage: number;
  from?: Date;
  to?: Date;
  typeId?: number;
  categoryId?: number;
  searchText?: string;
}
