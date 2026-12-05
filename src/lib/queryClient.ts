import { QueryClient } from '@tanstack/react-query'

// One shared cache for all server data (accounts, transactions, debts, ...).
// Pages read from it with useQuery(); it refetches when data goes stale.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000, // treat fetched data as fresh for 30 s before refetching
      retry: 1,
    },
  },
})
