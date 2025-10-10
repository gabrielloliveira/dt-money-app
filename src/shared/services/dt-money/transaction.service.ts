import { dtMoneyApi } from "@/shared/api/dt-money";
import { TransactionCategory } from "@/shared/interfaces/https/categories.response";

export async function getTransactionCategories(): Promise<
  TransactionCategory[]
> {
  const { data } = await dtMoneyApi.get<TransactionCategory[]>(
    "/transaction/categories",
  );
  return data;
}
