import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Landing } from "./components/Landing";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import { Home } from "./components/Home";
import { Events } from "./components/Events";
import { EventDetail } from "./components/EventDetail";
import { Tips } from "./components/Tips";
import { TipDetail } from "./components/TipDetail";
import { ProtectedRoute } from "./components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
  },
  {
    path: "/entrar",
    element: <Login />,
  },
  {
    path: "/conectar",
    element: <Register />,
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { path: "inicio", element: <Home /> },
      { path: "eventos", element: <Events /> },
      { path: "eventos/:id", element: <EventDetail /> },
      { path: "dicas", element: <Tips /> },
      { path: "dicas/:id", element: <TipDetail /> },
    ],
  },
]);
