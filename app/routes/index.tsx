import { Routes, Route } from "react-router";
import { PLPPage } from "../page/PLP";
import { PDPPage } from "../page/PDP";

export function RoutesConfig() {
  return (
    <div>
      <Routes>
        <Route index element={<PLPPage />} />
        <Route path="/hola" element={<PDPPage />} />
      </Routes>
    </div>
  );
}
