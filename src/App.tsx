import Cart from "./pages/cart";
import Home from "./pages/home";
import NotFound from "./pages/404";
import Header from "./layout/header";
import Footer from "./layout/footer";
import Referances from "./pages/referances";
import { Route, Routes, useLocation } from "react-router";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";

export default function App() {
    // const clickScrollTop = useRef(window.scrollTo(0, 0))?
    const clickScrollTop = useLocation()
    console.log(clickScrollTop.hash)

    useEffect(() => {
        if (clickScrollTop.hash) return;
        window.scrollTo({top: 0, left: 0, behavior: "smooth"})
    }, [clickScrollTop.hash, clickScrollTop.pathname])

    return (
        <div >
            <Header />
            <Routes>
                <Route path="*" element={<NotFound />} />
                <Route index element={<Home />} />
                <Route path="cart" element={<Cart />} />
                <Route path="referances" element={<Referances />} />
            </Routes>
            <Toaster />
            <Footer />
        </div>
    )
}
