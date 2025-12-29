import { Route, Routes } from "react-router-dom";
import AllResipes from "./page/all-resipes/AllResipes";
import Home from "./page/home/Home";

export default function Layout() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/resipes" element={<AllResipes />} />

        </Routes>
    )
}
