import { PDPPage } from "./page/PDP";
import { PLPPage } from "./page/PLP";
import { BrowserRouter, Routes, Route } from "react-router";

export default function Home() {
  return (
    // <BrowserRouter>
    //   <Routes>
    //     <Route index element={<PLPPage />} />
    //     <Route path="/hola" element={<PDPPage />} />
    //   </Routes>
    // </BrowserRouter>
    <PLPPage />
  );
}
