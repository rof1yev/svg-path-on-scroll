import { useScroll, motion, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { footerLinks } from "../constants";
import { FOOTER_LINK_ITEM } from "../types";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  const container = useRef<HTMLDivElement>(null);
  const texts = useRef<SVGTextPathElement[]>([]);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-700, 0]);

  useEffect(() => {
    scrollYProgress.on("change", (e: number) => {
      texts.current.forEach((text: SVGTextPathElement, i: number) => {
        text.setAttribute("startOffset", `${-45 + i * 45 + e * 45}%`);
      });
    });
  }, [scrollYProgress]);

  return (
    <footer id="footer" ref={container}>
      <svg viewBox="0 0 250 90" className="mb-40 w-full">
        <path
          id="curve"
          fill="none"
          d="m0,88.5c61.37,0,61.5-68,126.5-68,58,0,51,68,123,68"
        />
        <text className="text-[6px] uppercase fill-rose-500">
          {[...Array(3)].map((_, i: number) => (
            <textPath
              ref={(ref) => {
                if (ref) texts.current[i] = ref;
              }}
              key={i}
              href="#curve"
              startOffset={i * 45 + "%"}
            >
              Rofiyev Dilshod Software Developer
            </textPath>
          ))}
        </text>
      </svg>

      <Link
        href="#"
        className="flex items-center gap-2 hover:cursor-pointer absolute left-1/2 -translate-x-1/2 -bottom-1/2 translate-y-1/2"
      >
        <Image
          src="/logo.png"
          alt="Logo"
          width={180}
          height={180}
          loading="lazy"
          className="border border-rose-500 rounded-full"
        />
        <span className="sr-only">@rof1yev</span>
      </Link>

      <div className="h-[250px] overflow-hidden">
        <motion.div
          style={{ y }}
          className="flex flex-col space-y-10 justify-center py-10 bg-gray-50 border-t border-gray-100"
        >
          <nav className="flex justify-center flex-wrap gap-6 text-gray-500 font-medium">
            {footerLinks.map(({ label }: FOOTER_LINK_ITEM) => (
              <a key={label} className="hover:text-gray-900" href="#">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex justify-center space-x-5">
            <Image
              src="https://img.icons8.com/fluent/30/000000/facebook-new.png"
              alt="Image"
              width={30}
              height={30}
            />
            <Image
              src="https://img.icons8.com/fluent/30/000000/linkedin-2.png"
              alt="Image"
              width={30}
              height={30}
            />
            <Image
              src="https://img.icons8.com/fluent/30/000000/instagram-new.png"
              alt="Image"
              width={30}
              height={30}
            />
            <Image
              src="https://img.icons8.com/fluent/30/000000/facebook-messenger--v2.png"
              alt="Image"
              width={30}
              height={30}
            />
            <Image
              src="https://img.icons8.com/fluent/30/000000/twitter.png"
              alt="Image"
              width={30}
              height={30}
            />
          </div>
          <p className="text-center text-gray-700 font-medium">
            &copy; {new Date().getFullYear()} Company @rof1yev. All rights
            reservered.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
