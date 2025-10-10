import { dtMoneyApi } from "@/shared/api/dt-money";
import { TransactionCategory } from "@/shared/interfaces/https/categories.response";
import { CreateTransactionInterface } from "@/shared/interfaces/https/transaction.request";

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
