import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { CreateTransactionInterface } from "@/shared/interfaces/https/transaction.request";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/shared/colors";
import { useBottomSheetContext } from "@/context/bottomsheet.context";
import CurrencyInput from "react-native-currency-input";
import { TransactionSelectTypeSelector } from "../SelectType";
import { SelectCategoryModal } from "../SelectCategoryModal";

export function NewTransaction() {
  const { closeBottomSheet } = useBottomSheetContext();

  const [transaction, setTransaction] = useState<CreateTransactionInterface>({
    categoryId: 0,
    typeId: 0,
    value: 0,
    description: "",
  });

  function setTransactionData(
    key: keyof CreateTransactionInterface,
    value: string | number,
  ) {
    setTransaction((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  }

  return (
    <View className="px-8 py-5">
      <TouchableOpacity
        className="w-full flex-row items-center justify-between"
        onPress={closeBottomSheet}
      >
        <Text className="text-white text-xl font-bold">Nova transação</Text>
        <MaterialIcons name="close" color={colors.gray[700]} size={20} />
      </TouchableOpacity>

      <View className="flex-1 mt-8 mb-8">
        <TextInput
          className="text-white text-lg h-[50px] bg-background-primary my-2 rounded-[6] pl-4"
          placeholder="Descrição"
          placeholderTextColor={colors.gray[700]}
          value={transaction.description}
          onChangeText={(text) => {
            setTransactionData("description", text);
          }}
        />
        <CurrencyInput
          className="text-white text-lg h-[50px] bg-background-primary my-2 rounded-[6] pl-4"
          value={transaction.value}
          prefix="R$ "
          delimiter="."
          separator=","
          precision={2}
          minValue={0}
          onChangeValue={(value) => {
            setTransactionData("value", value ?? 0);
          }}
        />
        <SelectCategoryModal
          selectedCategory={transaction.categoryId}
          onSelect={(categoryId) =>
            setTransactionData("categoryId", categoryId)
          }
        />
        <TransactionSelectTypeSelector
          typeId={transaction.typeId}
          setTransactionType={(typeId) => setTransactionData("typeId", typeId)}
        />
      </View>
    </View>
  );
}
