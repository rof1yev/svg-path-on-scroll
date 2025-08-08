"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { IoArrowDownOutline } from "react-icons/io5";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import Link from "next/link";

export default function HomePage() {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <main>
      <Navbar />
      <div className="h-screen">
        <div className="flex flex-col justify-center items-center h-full">
          <h1 className="text-[8vw]">Scroll Down</h1>
          <Link href="#footer">
            <IoArrowDownOutline className="animate-bounce size-7" />
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  );
}
