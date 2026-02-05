import {
  createBrowserRouter,
  RouterProvider,
  type RouteObject,
} from "react-router-dom";
import { SignIn } from "./routes/public/signIn";
import { SignUp } from "./routes/public/signUp";
import { LiveChatWidget } from "@livechat/widget-react";
import { PUBLIC_PATHS, PROTECTED_PATHS } from "./config/path";
import { PublicLayout } from "./auth/publicLayout";
import { ProtectedLayout } from "./auth/protectedLayout";
import { NotFoundPage } from "./routes/public/notFoundPage";
import { AiTools } from "./routes/protected/aiTools";
import { persistor, store } from "./store";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
function App() {
  const routes: RouteObject[] = [
    {
      element: <PublicLayout />,
      errorElement: <NotFoundPage />,
      children: [
        {
          path: PUBLIC_PATHS.HOME,
          element: <SignIn />,
        },
        {
          path: PUBLIC_PATHS.SIGN_UP,
          element: <SignUp />,
        },
      ],
    },
    {
      element: <ProtectedLayout />,
      errorElement: <NotFoundPage />,
      children: [
        {
          path: PROTECTED_PATHS.DASHBOARD,
          element: <AiTools />,
        },
      ],
    },
  ];

  const router = createBrowserRouter(routes);
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
        <LiveChatWidget license="17086308" visibility="minimized" />
      </PersistGate>
    </Provider>
  );
}

export default App;
