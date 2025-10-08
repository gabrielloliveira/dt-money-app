import { PublicStackParamsList } from "@/routes/PublicRoutes";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Text, TouchableOpacity, View } from "react-native";

export function Register(){
  const navigation =
      useNavigation<NativeStackNavigationProp<PublicStackParamsList>>();
  return (
    <View>
      <Text>Tela de registro</Text>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text>voltar</Text>
      </TouchableOpacity>
    </View>
  )
}
