import { Link } from "react-router";
import toast from "react-hot-toast";
import { useCartStore } from "../lib/store";
import NoPicture from "../assets/no-picture.jpg";
import { House, ShoppingBasket, Trash } from "lucide-react";
import { Fades } from "@animate-ui/react/primitives/effects/fade";

interface zoomanimationType {
    delay?: number
    initialOpacity?: number
    opacity?: number
    inView: boolean
}

export default function Cart({ delay = 0, initialOpacity = 0, opacity = 1, inView=true }: zoomanimationType) {
    // This is code write for store
    const cart = useCartStore((state) => state.items)
    const remove = useCartStore((state) => state.removeCart)
    const clear = useCartStore((state) => state.clearFoods)
    let increase = useCartStore((state) => state.increaseFood)
    let decrease = useCartStore((state) => state.decreaseFood)

    // This is function for remove basket
    const removeFunction = () => {
        remove(),
            toast.success("Səbət təmizləndi!")
    }

    return (
        <section className="min-h-dvh">
            <div className="container px-4 mx-auto">
                <div className="flex place-content-between items-center mt-10 pt-3 pb-6">
                    <h1 className="text-xl">Səbət</h1>
                    <button disabled={!cart.length} onClick={removeFunction} className="bg-red-700 cursor-pointer flex gap-2 rounded-lg px-4 py-2 text-white active:scale-97 disabled:active:scale-100 transition-all ease-out disabled:cursor-not-allowed disabled:opacity-50 shadow-md"><Trash /> Səbəti təmizlə</button>
                </div>
                {!cart.length && (
                    <div className="flex flex-col items-center text-center place-content-center mt-20">
                        <span><ShoppingBasket color="#525252" size={80} /></span>
                        <h1 className="text-3xl">Səbətdə yemək yoxdur.</h1>
                        <p className="text-neutral-800 text-md text-xl pt-3 pb-6">Əsas səhifəyə geri dön və səbətə yemək əlavə et.</p>
                        <Link to={"/"}>
                            <button className="bg-[#4F5B2A] flex items-center gap-2 text-white rounded-lg px-4 py-2 cursor-pointer shadow-md active:scale-97 transition-all ease-out">
                                <span><House /></span>
                                Əsas səhifə
                            </button>
                        </Link>
                    </div>
                )}
                <div key={`${delay}-${initialOpacity}-${opacity}-${inView}`}>
                    <Fades holdDelay={100} delay={delay} initialOpacity={initialOpacity} opacity={opacity} inView={inView}>
                        {cart.map((item, index) => (
                            <>
                                <div key={index} className="border border-neutral-300 bg-white rounded-lg flex place-content-between px-4 py-4 mb-4">
                                    <div className="flex flex-col justify-between">
                                        <article>
                                            <h1 className="text-xl pb-0.5">{item.name}</h1>
                                            <p className="bg-[#B8892D] text-white text-md mb-2 mt-1 inline-block py-2 px-4 rounded-lg">{item.category}</p>
                                            <p className="text-neutral-800 pb-8">{item.ingedrients?.toString().replaceAll(",", ", ")}</p>
                                        </article>
                                        <div className="flex gap-6">
                                            <div className="bg-neutral-100 rounded-lg flex w-40 justify-between items-center gap-2">
                                                <button onClick={() => decrease(item)} disabled={item.quantity > 1 ? false : true} className="bg-[#4F5B2A] text-lg w-10 h-10 rounded-lg flex items-center justify-center text-white disabled:cursor-not-allowed disabled:opacity-50 transition-opacity ease-out cursor-pointer">-</button>
                                                <span className="text-center text-neutral-600">{item.quantity}</span>
                                                {/* <input className="w-15 h-full text-center text-neutral-700" type="number" min={1} inputMode="numeric" value={item.quantity}/> */}
                                                <button onClick={() => increase(item)} className="bg-[#4F5B2A] text-lg w-10 h-10 rounded-lg flex items-center justify-center text-white cursor-pointer">+</button>
                                            </div>
                                            <button className="bg-red-700 py-2 px-4 text-white active:scale-97 rounded-lg font-medium cursor-pointer" onClick={() => (clear(item), toast.success(() => <span><strong>{item.name}</strong> yeməyi səbətdən silindi!</span>))}>Sil</button>
                                        </div>
                                    </div>
                                    <picture>
                                        <img className="aspect-square" src={NoPicture} width={150} loading="lazy" />
                                    </picture>
                                </div>
                            </>
                        ))}
                    </Fades>
                </div>
            </div>
        </section>
    )
}
