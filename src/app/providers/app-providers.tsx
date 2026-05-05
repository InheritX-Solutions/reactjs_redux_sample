import type { PropsWithChildren } from "react";
import { Provider } from "react-redux";
import { store } from "@/app/store";
import { ErrorBoundary } from "@/app/providers/error-boundary";

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ErrorBoundary>
      <Provider store={store}>{children}</Provider>
    </ErrorBoundary>
  );
}
