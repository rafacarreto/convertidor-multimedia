import { Menu, Zap } from "lucide-react";
import Link from "next/link";
// import { Button } from "./ui/button"; // If we had shadcn buttons, but we'll use standard tailwind for now

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between py-4 px-6 md:px-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl cursor-pointer">
                <Zap className="w-6 h-6 text-orange-500 fill-orange-500" />
                <span>FileConverter</span>
            </Link>

            {/* Simple menu for now */}
            <div className="hidden md:flex items-center gap-6">
                <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                    Home
                </Link>
                <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">
                    About
                </Link>
                <Link href="https://github.com" target="_blank" className="text-sm font-medium hover:text-primary transition-colors">
                    GitHub
                </Link>
            </div>

            <button className="md:hidden">
                <Menu className="w-6 h-6" />
            </button>
        </nav>
    );
}
