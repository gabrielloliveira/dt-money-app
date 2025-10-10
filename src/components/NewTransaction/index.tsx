import { useState } from "react";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import * as Yup from "yup";
import { CreateTransactionInterface } from "@/shared/interfaces/https/transaction.request";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/shared/colors";
import { useBottomSheetContext } from "@/context/bottomsheet.context";
import CurrencyInput from "react-native-currency-input";
import { TransactionSelectTypeSelector } from "../SelectType";
import { SelectCategoryModal } from "../SelectCategoryModal";
import { transactionSchema } from "./schema";
import { AppButton } from "../AppButton";
import { ErrorMessage } from "../ErrorMessage";
import { useTransactionContext } from "@/context/transaction.context";
import { useHandlerError } from "@/shared/hooks/useHandlerError";

type ValidationErrors = Record<keyof CreateTransactionInterface, string>;

export function NewTransaction() {
  const { closeBottomSheet } = useBottomSheetContext();
  const { handlerError } = useHandlerError();
  const { createTransaction } = useTransactionContext();

  const [isLoading, setIsLoading] = useState(false);

  const [transaction, setTransaction] = useState<CreateTransactionInterface>({
    categoryId: 0,
    typeId: 0,
    value: 0,
    description: "",
  });
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>();

  function setTransactionData(
    key: keyof CreateTransactionInterface,
    value: string | number,
  ) {
    setTransaction((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  }

  async function handleCreateTransaction() {
    try {
      setIsLoading(true);
      await transactionSchema.validate(transaction, {
        abortEarly: false,
      });
      await createTransaction(transaction);
      closeBottomSheet();
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        const errors = {} as ValidationErrors;
        error.inner.forEach((e) => {
          if (e.path) {
            errors[e.path as keyof CreateTransactionInterface] = e.message;
          }
        });
        setValidationErrors(errors);
      } else {
        handlerError(error, "Não foi possível criar a transação");
      }
    } finally {
      setValidationErrors({} as ValidationErrors);
      setIsLoading(false);
    }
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
        {validationErrors?.description && (
          <ErrorMessage>{validationErrors.description}</ErrorMessage>
        )}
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
        {validationErrors?.value && (
          <ErrorMessage>{validationErrors.value}</ErrorMessage>
        )}
        <SelectCategoryModal
          selectedCategory={transaction.categoryId}
          onSelect={(categoryId) =>
            setTransactionData("categoryId", categoryId)
          }
        />
        {validationErrors?.categoryId && (
          <ErrorMessage>{validationErrors.categoryId}</ErrorMessage>
        )}
        <TransactionSelectTypeSelector
          typeId={transaction.typeId}
          setTransactionType={(typeId) => setTransactionData("typeId", typeId)}
        />
        {validationErrors?.typeId && (
          <ErrorMessage>{validationErrors.typeId}</ErrorMessage>
        )}

        <View className="my-4">
          <AppButton onPress={handleCreateTransaction}>
            {isLoading ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              "Registrar"
            )}
          </AppButton>
        </View>
      </View>
    </View>
  );
}
