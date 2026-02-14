"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import localFont from "next/font/local";

export default function Navbar(){
    return(
        <nav className="w-full px-8 py-6 flex items-center justify-between border-b border-neutral-800">
            {/* Logo */}
            <Link href="/">
                <Image
                    src= "/image/logo.jpg"
                    alt="Hantam Suara Logo"
                    width={35}
                    height={60}
                    priority
                    className="object-contain"
                />
            </Link>
            <h1 className="text-primary font-bold tracking-widest text-lg">
                HANTAM SUARA
            </h1>

            {/* Menu */}
            <div className="text-(--font-gilland) flex gap-8 text-sm font-medium">
                <Link rel="stylesheet" href="#" className="hover:text-primary transition">
                News
                </Link>
                <Link rel="stylesheet" href="#" className="hover:text-primary transition">
                Media Partner
                </Link>
                <Link rel="stylesheet" href="#" className="hover:text-primary transition">
                Press Release
                </Link>
            </div>
        </nav>
    )
}