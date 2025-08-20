import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./@hooks/ProtectedRoutes";
import PublicRoute from "./@hooks/PublicRoute";
import routes from "./routes/routes";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map(({ path, element: Component, isPrivate }) => (
          <Route
            key={path}
            path={path}
            element={
              isPrivate ? (
                <ProtectedRoute>
                  <Component />
                </ProtectedRoute>
              ) : (
                <PublicRoute>
                  <Component />
                </PublicRoute>
              )
            }
          />
        ))}
      </Routes>
    </BrowserRouter>
  );
};

export default App;
