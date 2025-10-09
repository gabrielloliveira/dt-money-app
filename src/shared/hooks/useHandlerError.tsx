import { useSnackbarContext } from "@/context/snackbar.context";
import { AppError } from "../helpers/AppError";

export function useHandlerError() {
  const { notify } = useSnackbarContext();
  function handlerError(error: unknown, defaultMessage?: string) {
    const isAppError = error instanceof AppError;

    const message = isAppError
      ? error.message
      : (defaultMessage ?? "Falha na requisição");

    notify({
      message,
      type: "error",
    });
  }

  return {
    handlerError,
  };
}
