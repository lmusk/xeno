import { store } from "@redux/store";

declare global {
  interface Window {
    xenoCreditCallback: (success: boolean) => void;
  }
}

