import { dtMoneyApi } from "@/shared/api/dt-money";
import { TransactionCategory } from "@/shared/interfaces/https/categories.response";
import {
  CreateTransactionInterface,
  ListTransactionParams,
} from "@/shared/interfaces/https/transaction.request";
import { ListTransactionResponse } from "@/shared/interfaces/https/transaction.response";
import qs from "qs";

export async function getTransactionCategories(): Promise<
  TransactionCategory[]
> {
  const { data } = await dtMoneyApi.get<TransactionCategory[]>(
    "/transaction/categories",
  );
  return data;
}

export async function createTransaction(
  transactionData: CreateTransactionInterface,
) {
  await dtMoneyApi.post("/transaction", transactionData);
}

export async function listTransactions(
  params: ListTransactionParams,
): Promise<ListTransactionResponse> {
  const { data } = await dtMoneyApi.get<ListTransactionResponse>(
    "/transaction",
    {
      params,
      paramsSerializer: () => qs.stringify(params, { arrayFormat: "repeat" }),
    },
  );
  return data;
}
