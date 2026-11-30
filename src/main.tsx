import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from "react-router";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import MainStore from '@/store/MainStore'
import { Toaster } from "@/components/ui/toast"


const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={MainStore}>
    <BrowserRouter>
    <QueryClientProvider client={queryClient}>
    <App />
    <Toaster />
    </QueryClientProvider>
  </BrowserRouter>
  </Provider>
  </StrictMode>,
)
