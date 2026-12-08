import { ThemeProvider } from './theme-provider';
import { ToastProvider } from './toast-provider';
import { StackFilterProvider } from './stack-filter-provider';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <StackFilterProvider>{children}</StackFilterProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
