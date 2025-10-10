import { createContext, ReactNode, useContext, useState } from "react";
import { TransactionCategory } from "@/shared/interfaces/https/categories.response";
import * as transactionService from "@/shared/services/dt-money/transaction.service";
import { CreateTransactionInterface } from "@/shared/interfaces/https/transaction.request";

export type TransactionContextType = {
  fetchCategories: () => Promise<void>;
  createTransaction: (
    transactionData: CreateTransactionInterface,
  ) => Promise<void>;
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

  async function createTransaction(
    transactionData: CreateTransactionInterface,
  ) {
    await transactionService.createTransaction(transactionData);
  }

  return (
    <TranscationContext.Provider
      value={{ categories, fetchCategories, createTransaction }}
    >
      {children}
    </TranscationContext.Provider>
  );
}

export function useTransactionContext() {
  return useContext(TranscationContext);
}
