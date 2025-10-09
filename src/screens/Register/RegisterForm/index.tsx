import { AppButton } from "@/components/AppButton";
import { AppInput } from "@/components/AppInput";
import { PublicStackParamsList } from "@/routes/PublicRoutes";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { useForm } from "react-hook-form";
import { ActivityIndicator, Text, View } from "react-native";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "./schema";
import { useAuthContext } from "@/context/auth.context";
import { useHandlerError } from "@/shared/hooks/useHandlerError";
import { colors } from "@/shared/colors";

export interface RegisterFormParams {
  email: string;
  name: string;
  password: string;
  confirmPassword: string;
}

export function RegisterForm() {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<RegisterFormParams>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    resolver: yupResolver(schema),
  });
  const { handleRegister } = useAuthContext();
  const { handlerError } = useHandlerError();
  const navigation = useNavigation<NavigationProp<PublicStackParamsList>>();

  async function onSubmit(userData: RegisterFormParams) {
    try {
      await handleRegister(userData);
    } catch (error) {
      handlerError(error, "Falha ao se cadastrar");
    }
  }
  return (
    <>
      <AppInput
        control={control}
        name="name"
        label="NOME"
        placeholder="Seu nome completo"
        leftIconName="person"
      />
      <AppInput
        control={control}
        name="email"
        label="EMAIL"
        placeholder="Digite seu email"
        leftIconName="mail-outline"
      />

      <AppInput
        control={control}
        name="password"
        label="SENHA"
        placeholder="Sua senha"
        leftIconName="lock-outline"
        secureTextEntry
      />

      <AppInput
        control={control}
        name="confirmPassword"
        label="SENHA"
        placeholder="Confirme sua senha"
        leftIconName="lock-outline"
        secureTextEntry
      />

      <View className="flex-1 justify-between mt-8 mb-6 min-h-[250px]">
        <AppButton iconName="arrow-forward" onPress={handleSubmit(onSubmit)}>
          {isSubmitting ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            "Cadastrar"
          )}
        </AppButton>
        <View>
          <Text className="mb-6 text-gray-300 text-base">
            Já tem uma conta?
          </Text>
          <AppButton
            iconName="arrow-forward"
            mode="outline"
            onPress={() => navigation.goBack()}
          >
            Acessar
          </AppButton>
        </View>
      </View>
    </>
  );
}
