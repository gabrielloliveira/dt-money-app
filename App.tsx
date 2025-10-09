import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Snackbar } from "@/components/Snackbar";
import { AuthContextProvider } from "@/context/auth.context";
import { BottomSheetProvider } from "@/context/bottomsheet.context";
import { SnackbarContextProvider } from "@/context/snackbar.context";
import NavigationRoutes from "@/routes";
import "@/styles/global.css";

export default function App() {
  return (
    <GestureHandlerRootView className="flex-1">
      <SnackbarContextProvider>
        <AuthContextProvider>
          <BottomSheetProvider>
            <NavigationRoutes />
            <Snackbar />
          </BottomSheetProvider>
        </AuthContextProvider>
      </SnackbarContextProvider>
    </GestureHandlerRootView>
  );
}
