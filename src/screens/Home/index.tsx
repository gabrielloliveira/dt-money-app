import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppHeader } from "@/components/AppHeader";
import { useAuthContext } from "@/context/auth.context";

export function Home(){
  const {handleLogout} = useAuthContext();
  return (
    <SafeAreaView className="flex-1 bg-background-primary">
      <AppHeader/>
      <Text>Home Screen</Text>
      <TouchableOpacity onPress={handleLogout}>
        <Text>Logout</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}
