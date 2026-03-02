import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import AppRouter from "./router/AppRouter";
import { FormProvider } from "./context/FormContext";

export default function App() {
  return (
    <FormProvider>
      <Toaster position="top-center" reverseOrder={false} />
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </FormProvider>
  );
}
