import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import { TodoProvider } from "./context/TodoContext.jsx";
import Error from "./pages/Error.jsx";
import Home from "./pages/Home.jsx";
import ErrorTodo from "./components/ErrorTodo.jsx";
import Todos from "./pages/Todos.jsx";
import Todo from "./components/Todo.jsx";
import Create from "./pages/Create.jsx";
import Preferences from "./pages/Preferences.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

const router = createBrowserRouter([
  {
    path: "*",
    element: <Error />,
  },
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/todos",
    element: <Todos />,
    children: [
      {
        path: "/todos/:id",
        element: <Todo />,
        errorElement: <ErrorTodo />,
      },
    ],
  },
  {
    path: "/create",
    element: <Create />,
  },
  {
    path: "/preferences",
    element: <Preferences />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <TodoProvider>
        <RouterProvider router={router} />
      </TodoProvider>
    </ThemeProvider>
  </StrictMode>,
);
