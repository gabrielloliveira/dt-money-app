import { TotalTransactions, Transaction } from "../transaction.interface";

export interface ListTransactionResponse {
  data: Transaction[];
  totalRows: number;
  totalPages: number;
  page: number;
  perPage: number;
  totalTransactions: TotalTransactions;
}
