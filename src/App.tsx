import Cart from "./pages/cart";
import Home from "./pages/home";
import NotFound from "./pages/404";
import { useEffect } from "react";
import Header from "./layout/header";
import Footer from "./layout/footer";
import { CircleX } from "lucide-react";
import Referances from "./pages/referances";
import { Route, Routes, useLocation } from "react-router";
import toast, { ToastBar, Toaster } from "react-hot-toast";

export default function App() {
    // const clickScrollTop = useRef(window.scrollTo(0, 0))
    
    // ======
    // Scroll Restoration in React Router: [https://dev.to/tene/scroll-restoration-in-react-router-4gnm] ‒ TenE - DEV
    const clickScrollTop = useLocation()

    useEffect(() => {
        if (clickScrollTop.hash) return;
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" })
    }, [clickScrollTop.hash, clickScrollTop.pathname])
    // ======

    return (
        <div >
            <Header />
            <Routes>
                <Route path="*" element={<NotFound />} />
                <Route index element={<Home />} />
                <Route path="cart" element={<Cart />} />
                <Route path="referances" element={<Referances />} />
            </Routes>
            <Toaster toastOptions={{ removeDelay: 6000 }}>
                {(t: any) => (
                    <ToastBar toast={t}>
                        {({ icon, message }) => (
                            <>
                                {icon}
                                {message}
                                <button className="cursor-pointer px-2 h-full" onClick={() => toast.dismiss(t.id)}><CircleX size={23} /></button>
                            </>
                        )}
                    </ToastBar>
                )}
            </Toaster>
            <Footer />
        </div>
    )
}
