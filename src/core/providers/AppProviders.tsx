import type { ReactNode } from "react";
import { QueryProvider } from "./QueryProvider";
import { ThemeProvider } from "./ThemeProvider";
import { DirectionProvider } from "./DirectionProvider";
import { LanguageProvider } from "./LanguageProvider";
import { ToastContainer } from "../components/ui/Toast";

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({
  children,
}: AppProvidersProps) {
  return (
    <QueryProvider>
      <ThemeProvider>
        <DirectionProvider>
          <LanguageProvider>
            <ToastContainer>
              {children}
            </ToastContainer>
          </LanguageProvider>
        </DirectionProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}

export default AppProviders;