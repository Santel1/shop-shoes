"use client";
import s from "./Header.module.scss";

import MobileHeader from "../MobileHeader/MobileHeader";
import React, { useEffect, useState } from "react";
import { useParams, usePathname } from "next/navigation";
import clsx from "clsx";
import DesktopNavLinks from "../DesktopNavLinks/DesktopNavLinks";
import Cart from "@/modules/cart/components/Cart/Cart";
import { useLockBodyScroll } from "@/shared/hooks/useBlockScroll";

export default function Header() {
  const pathname = usePathname();
  const params = useParams<{ locale: string }>();
  const locale = params?.locale ?? "en";
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useLockBodyScroll(isCartOpen);

  const isNotHome = pathname !== `/${locale}`;

  return (
    <>
      <header
        className={clsx(
          s.header,
          scrolled && s.scrolled,
          isNotHome && s.notHome,
        )}
      >
        <MobileHeader setIsCartOpen={setIsCartOpen} isCartOpen={isCartOpen} />
        <DesktopNavLinks setIsCartOpen={setIsCartOpen} />
      </header>
      <Cart setIsCartOpen={setIsCartOpen} isCartOpen={isCartOpen} />
    </>
  );
}

// "use client";
// import s from "./Header.module.scss";

// import MobileHeader from "../MobileHeader/MobileHeader";
// import React, { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";
// import clsx from "clsx";
// import DesktopNavLinks from "../DesktopNavLinks/DesktopNavLinks";
// import Cart from "@/modules/cart/components/Cart/Cart";
// import { useLockBodyScroll } from "@/shared/hooks/useBlockScroll";

// export default function Header() {
//   const pathname = usePathname();
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useLockBodyScroll(isCartOpen);
//   useEffect(() => {
//     // Скролл
//     const handleScroll = () => {
//       if (window.scrollY > 50) {
//         setScrolled(true);
//       } else {
//         setScrolled(false);
//       }
//     };
//     // Навешиваем слушатели
//     window.addEventListener("scroll", handleScroll);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, [scrolled, isCartOpen]);

//   return (
//     <header className={clsx(s.header, scrolled && s.scrolled)}>
//       <MobileHeader
//         isScrolled={scrolled}
//         isNotHome={pathname !== "/en"}
//       />
//       <DesktopNavLinks
//         isScrolled={scrolled}
//         setIsCartOpen={setIsCartOpen}
//         isNotHome={pathname !== "/en"}
//       />
//       <Cart isOpen={isCartOpen} setIsOpen={setIsCartOpen} />
//     </header>
//   );
// }
