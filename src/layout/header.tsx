import { ShoppingCart } from "lucide-react";
import { Link } from "react-router";
import { useCartStore } from "../lib/store";

export default function Header() {
    const cart = useCartStore((state) => state.items)

    return (
        <header className="bg-white shadow-md py-5 sticky top-0 z-10">
            <div className="container px-4 mx-auto">
                <nav className="flex justify-between items-center">
                    <Link to={"/"}><h1 className="text-lg lg:text-2xl">QR Food Menu</h1></Link>
                    <Link to={"/cart"}>
                        <button className="text-white flex items-center gap-2 bg-[#4F5B2A] rounded-lg px-4 py-2 active:scale-97 transition-all ease-out cursor-pointer shadow-md"><span className="hidden lg:block"><ShoppingCart /></span> Səbətdə {cart.length} yemək var</button>
                    </Link>
                </nav>
            </div>
        </header>
    )
}
