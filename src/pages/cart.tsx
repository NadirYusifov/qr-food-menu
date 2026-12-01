import { Trash } from "lucide-react";
import { useCartStore } from "../lib/store";
import NoPicture from "../assets/no-picture.jpg"
import toast, { Toaster } from "react-hot-toast";

export default function Cart() {
    const cart = useCartStore((state) => state.items)
    const remove = useCartStore((state) => state.removeCart)
    const clear = useCartStore((state) => state.clearFoods)
    let increase = useCartStore((state) => state.increaseFood)
    let decrease = useCartStore((state) => state.decreaseFood)
    console.log(cart)

    const removeFunction = () => {
        remove(),
            toast.success("Səbət təmizləndi!")
    }

    return (
        <section className="min-h-dvh">
            <div className="container px-4 mx-auto">
                <div className="flex place-content-between items-center mt-10 pt-3 pb-6">
                    <h1 className="text-xl">Səbət</h1>
                    <button disabled={!cart.length} onClick={removeFunction} className={`bg-red-600 flex gap-2 rounded-lg px-4 py-2 text-white active:scale-97 transition-all ease-out disabled:cursor-not-allowed disabled:opacity-50`}><Trash /> Səbəti təmizlə</button>
                </div>

                {/* Səbətdə yoxdur yazılacaq. */}
                {!cart.length && (
                    <div className="flex place-content-center mt-20">
                        <h1 className="text-2xl">Səbətdə məhsul yoxdur.</h1>
                    </div>
                )}

                {cart.map((item, index) => (
                    <>
                        <div key={index} className="border border-neutral-300 bg-white rounded-lg flex place-content-between px-4 py-4 mb-4">
                            <div className="flex flex-col justify-between">
                                <article>
                                    <h1 className="text-xl pb-0.5">{item.name}</h1>
                                    <p className="text-lg pb-2">{item.category}</p>
                                    <p className="text-neutral-800 pb-8">{item.ingedrients?.toString().replaceAll(",", ", ")}</p>
                                </article>
                                <div className="flex gap-6">
                                    <div className="bg-[#4F5B2A] rounded-lg flex w-30 justify-between px-4 py-2">
                                        <button onClick={() => decrease(item)} className="rounded-lg flex items-center justify-center text-white">-</button>
                                        <span className="text-center text-white">{item.quantity}</span>
                                        <button onClick={() => increase(item)} className="rounded-lg flex items-center justify-center text-white">+</button>
                                    </div>
                                    <button className="bg-red-600 py-2 px-4 text-white active:scale-97 rounded-lg font-medium" onClick={() => (clear(item), toast.success(`${item.name} məhsulu silindi!`))}>Sil</button>
                                </div>
                            </div>
                                <picture>
                                    <img className="aspect-square" src={NoPicture} width={150} loading="lazy"/>
                                </picture>
                        </div>
                    </>
                ))}
                <Toaster />
            </div>
        </section>
    )
}
