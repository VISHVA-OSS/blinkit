// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./Layout";
import useScreenSize from "./useScreenSize";

import Home from "./Home";
import MobileView from "./MobileView";
import Category from "./Category";

// ✅ Import Categories Page
import Categories from "./Categories";

function ResponsiveHome() {
  const width = useScreenSize();

  if (width >= 1024) return <Home />;
  if (width >= 768) return <Category />;
  return <MobileView />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ✅ Layout Route */}
        <Route element={<Layout />}>

          {/* ✅ Home Page */}
          <Route path="/" element={<ResponsiveHome />} />

          {/* ✅ Categories Page */}
          <Route path="/categories" element={<Categories />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;