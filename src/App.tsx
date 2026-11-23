
import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardPage from "./pages/DashboardPage";
import MainLayout from "./components/layout/MainLayout";

import MessagesPage from "./pages/MessagesPage";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route
            path="/messages"
            element={<MessagesPage />}
          />
          <Route
            path="/settings"
            element={<div>Settings Page</div>}
          />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
