import toast from "react-hot-toast";
import type { Props } from "../../types";
import { useCartStore } from "../../lib/store";
import { ShoppingCartPlus } from "lucide-react";
import NoPicture from "../../assets/no-picture.jpg";

export default function Card({ food }: Props) {
    const addCart = useCartStore((state) => state.addToCart)

    return (
        <>
            <div className="bg-[#F5EFE3] rounded-lg shadow-md px-4 py-2 hover:scale-102 transition-all ease-out">
                <picture>
                    <img className="rounded-lg" src={NoPicture} loading="lazy" />
                </picture>
                <div className="pt-5">
                    <h1 className="text-xl font-medium">{food.name}</h1>
                    <p className="text-neutral-800 pt-1.5">{food.ingedrients?.toString().replaceAll(",", ", ")}</p>
                </div>
                <button onClick={() => (addCart({ ...food }), toast.success(<span>Səbətə <b>{food.name}</b> yeməyi əlavə olundu. </span>))} className="text-white flex place-content-center gap-2 w-full px-4 py-2 bg-[#4F5B2A] rounded-lg active:scale-97 mt-5 transition-all ease-out cursor-pointer"><span className="hidden lg:block"><ShoppingCartPlus /></span> Səbətə əlavə et</button>
            </div>
        </>
    )
}
