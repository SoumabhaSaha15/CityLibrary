import "@/index.css";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import ReactDOM from "react-dom/client";

import App from "@/App";
import ToastProvider from "@/contexts/Toast/ToastProvider";
import { queryClient } from "@/router";

const persister = createAsyncStoragePersister({ storage: window.localStorage });
ReactDOM.createRoot(document.getElementById("root")!).render(
  <ToastProvider>
    <PersistQueryClientProvider client={queryClient} persistOptions={{ persister }}>
      <App />
    </PersistQueryClientProvider>
  </ToastProvider>,
);
