import { createContext, ReactNode, useContext, useState } from "react";
import { TransactionCategory } from "@/shared/interfaces/https/categories.response";
import * as transactionService from "@/shared/services/dt-money/transaction.service";

export type TransactionContextType = {
  fetchCategories: () => Promise<void>;
  categories: TransactionCategory[];
};

export const TranscationContext = createContext({} as TransactionContextType);

export function TransactionContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [categories, setCategories] = useState<TransactionCategory[]>([]);
  async function fetchCategories() {
    const categoriesResponse =
      await transactionService.getTransactionCategories();
    setCategories(categoriesResponse);
  }

  return (
    <TranscationContext.Provider value={{ categories, fetchCategories }}>
      {children}
    </TranscationContext.Provider>
  );
}

export function useTransactionContext() {
  return useContext(TranscationContext);
}
