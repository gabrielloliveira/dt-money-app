import clsx from "clsx";
import Checkbox from "expo-checkbox";
import { useMemo, useState } from "react";
import {
  FlatList,
  Modal,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useTransactionContext } from "@/context/transaction.context";

interface Props {
  selectedCategory: number;
  onSelect: (categoryId: number) => void;
}

export function SelectCategoryModal({ selectedCategory, onSelect }: Props) {
  const [isVisible, setIsVisible] = useState(false);
  const { categories } = useTransactionContext();
  const selected = useMemo(
    () => categories.find(({ id }) => id === selectedCategory),
    [categories, selectedCategory],
  );

  function toggleModal() {
    setIsVisible(!isVisible);
  }

  function selectItem(id: number) {
    onSelect(id);
    setIsVisible(false);
  }

  return (
    <>
      <TouchableOpacity
        className="h-[50] bg-background-primary my-2 rounded-[6] pl-4 justify-center"
        onPress={toggleModal}
      >
        <Text
          className={clsx("text-lg", selected ? "text-white" : "text-gray-700")}
        >
          {selected?.name ?? "Categoria"}
        </Text>
      </TouchableOpacity>

      <Modal visible={isVisible} transparent animationType="slide">
        <TouchableWithoutFeedback onPress={toggleModal}>
          <View className="flex-1 justify-center items-center bg-black/50">
            <View className="w-[90%] bg-background-secondary p-4 rounded-xl">
              <Text className="text-white text-lg mb-4">
                Selecione uma categoria
              </Text>
              <FlatList
                data={categories}
                keyExtractor={(item) => `category-${item.id}`}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    className="flex-row items-center bg-gray-800 rounded-lg mb-2 p-4"
                    onPress={() => selectItem(item.id)}
                  >
                    <Checkbox
                      className="mr-2"
                      value={selected?.id === item.id}
                      onValueChange={() => selectItem(item.id)}
                    />
                    <Text className="text-white text-lg">{item.name}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
}
