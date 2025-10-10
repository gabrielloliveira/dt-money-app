import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";
import { TransactionCategory } from "@/shared/interfaces/https/categories.response";
import * as transactionService from "@/shared/services/dt-money/transaction.service";
import { CreateTransactionInterface } from "@/shared/interfaces/https/transaction.request";
import {
  TotalTransactions,
  Transaction,
} from "@/shared/interfaces/transaction.interface";

export type TransactionContextType = {
  fetchCategories: () => Promise<void>;
  createTransaction: (
    transactionData: CreateTransactionInterface,
  ) => Promise<void>;
  categories: TransactionCategory[];
  fetchTransactions: () => Promise<void>;
  totalTransactions: TotalTransactions;
  transactions: Transaction[];
};

export const TranscationContext = createContext({} as TransactionContextType);

export function TransactionContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [categories, setCategories] = useState<TransactionCategory[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [totalTransactions, setTotalTransactions] = useState<TotalTransactions>(
    {
      expense: 0,
      revenue: 0,
      total: 0,
    },
  );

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

  const fetchTransactions = useCallback(async () => {
    const transactionResponse = await transactionService.listTransactions({
      page: 1,
      perPage: 10,
    });
    setTransactions(transactionResponse.data);
    setTotalTransactions(transactionResponse.totalTransactions);
  }, []);

  return (
    <TranscationContext.Provider
      value={{
        categories,
        fetchCategories,
        createTransaction,
        fetchTransactions,
        totalTransactions,
        transactions,
      }}
    >
      {children}
    </TranscationContext.Provider>
  );
}

export function useTransactionContext() {
  return useContext(TranscationContext);
}
