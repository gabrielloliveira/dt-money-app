import { useEffect } from "react";
import { FlatList, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppHeader } from "@/components/AppHeader";
import { useAuthContext } from "@/context/auth.context";
import { useTransactionContext } from "@/context/transaction.context";
import { useHandlerError } from "@/shared/hooks/useHandlerError";
import { ListHeader } from "./ListHeader";

export function Home() {
  const { handleLogout } = useAuthContext();
  const { fetchCategories, fetchTransactions } = useTransactionContext();
  const { handlerError } = useHandlerError();

  async function handleFetchCategories() {
    try {
      await fetchCategories();
    } catch (error) {
      handlerError(error, "Falha ao buscar as categorias.");
    }
  }

  useEffect(() => {
    (async () => {
      await Promise.all([handleFetchCategories(), fetchTransactions()]);
    })();
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-background-primary">
      <FlatList
        ListHeaderComponent={<ListHeader />}
        className="bg-background-secondary"
        data={[]}
        renderItem={() => <></>}
      />
    </SafeAreaView>
  );
}
