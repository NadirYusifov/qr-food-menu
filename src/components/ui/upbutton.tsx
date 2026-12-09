import { ArrowUp } from "lucide-react";

export default function UpButton() {
    // ======
    // window: scrollY property: [https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollY] ‒ Window: scrollY property - MDN
    const scrollUp = () => {
        if (window.scrollY > 0) {
            window.scroll(0, 0)
        }
    }
    // ======

    return <button className={`bg-[#4F5B2A] w-13 h-13 rounded-lg cursor-pointer flex items-center justify-center shadow-md animate-up-button`} onClick={scrollUp}><ArrowUp color="white" /></button>

}
