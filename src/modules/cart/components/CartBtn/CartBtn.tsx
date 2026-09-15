import { useCart } from "@/context/CartContext";
import Icon from "@/shared/components/Icon/Icon";

import s from "./CartBtn.module.scss";
// import clsx from "clsx";

interface CartBtnProps {
  onClick: () => void;
  countClassName?: string;
  isNotHome?: boolean;
}

export default function CartBtn({ onClick, isNotHome }: CartBtnProps) {
  const { cart } = useCart();
  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <button
      onClick={onClick}
      className={s.cartBtn + (isNotHome ? ` ${s.isNotHome}` : "")}
    >
      <Icon iconName="icon-cart" className={s.cartIcon} />
      {itemCount > 0 && <span className={s.cartCount}>{itemCount}</span>}
    </button>
  );
}
