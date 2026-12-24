"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { MenuItem } from "@/types/navigation";
import {
  getCatalogItems,
  getCampaignsItems,
} from "@/modules/header/constants/menuItems";
import s from "./MobileHeader.module.scss";
import Icon from "@/shared/components/Icon/Icon";
import CartBtn from "../../../cart/components/CartBtn/CartBtn";
import MobileMenu from "../MobileMenu/MobileMenu";
import MobileMenuBtn from "../MobileMenuBtn/MobileMenuBtn";
import clsx from "clsx";
import { useLockBodyScroll } from "@/shared/hooks/useBlockScroll";

interface MobileHeaderProps {
  setIsCartOpen: (open: boolean) => void;
  isCartOpen: boolean;
}

export default function MobileHeader({
  setIsCartOpen,
  isCartOpen,
}: MobileHeaderProps) {
  const { locale } = useParams() as { locale: string };
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const catalogSubMenu = getCatalogItems(locale).map((item, index) => ({
    id: `catalog-${index}`,
    text: item.label,
    href: item.href,
  }));

  const campaignsSubMenu = getCampaignsItems(locale).map((item, index) => ({
    id: `campaigns-${index}`,
    text: item.label,
    href: item.href,
  }));

  const mobileMenuData: MenuItem[] = [
    {
      id: "catalog",
      text: "Catalog",
      href: `/${locale}/catalog`,
      subMenu: catalogSubMenu,
    },
    {
      id: "campaigns",
      text: "Campaigns",
      href: `/${locale}/campaigns`,
      subMenu: campaignsSubMenu,
    },
    { id: "info", text: "Info", href: `/${locale}/info` },
    { id: "about", text: "About", href: `/${locale}/about` },
    { id: "user", text: "User", href: `/${locale}/user` },
    { id: "cart", text: "Cart", href: `/${locale}/cart` },
  ];

  useLockBodyScroll(isMenuOpen);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };
    handleResize();
    if (isCartOpen) {
      setIsMenuOpen(false);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [setIsMenuOpen, isCartOpen, isMenuOpen]);

  return (
    <>
      <div className={clsx(s.mobileNavWrapper)}>
        <MobileMenuBtn
          visible={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        />
        <Link
          href={`/${locale}/`}
          className={s.link}
          onClick={() => {
            if (isMenuOpen) {
              setIsMenuOpen(false);
            }
          }}
        >
          <Icon iconName="icon-logo" className={s.logo} />
        </Link>
        <CartBtn onClick={() => setIsCartOpen(true)} />
      </div>
      <MobileMenu
        data={mobileMenuData}
        visible={isMenuOpen}
        setVisible={setIsMenuOpen}
      />
    </>
  );
}
