"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import Container from "@/shared/components/Container/Container";
import { useCart } from "@/context/CartContext";
import Icon from "@/shared/components/Icon/Icon";
import s from "./page.module.scss";

export default function Page() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const params = useParams<{ locale: string }>();
  const locale = params?.locale ?? "en";
  const subtotal = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const itemCount = cart.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <Container>
      <main className={s.page}>
        <h1 className={s.title}>Cart</h1>

        {cart.items.length === 0 ? (
          <section className={s.emptyState} aria-labelledby="empty-cart-title">
            <Icon
              iconName="icon-shopping-bag"
              className={s.emptyIcon}
              aria-hidden="true"
            />
            <h2 id="empty-cart-title">Your cart is empty</h2>
            <p>Find something special for your next look.</p>
            <Link className={s.primaryLink} href={`/${locale}/catalog`}>
              Continue shopping
            </Link>
          </section>
        ) : (
          <div className={s.layout}>
            <section
              className={s.products}
              aria-labelledby="cart-products-title"
            >
              <div className={s.sectionHeading}>
                <h2 id="cart-products-title">Products</h2>
                <span>{itemCount} items</span>
              </div>
              <ul className={s.productList}>
                {cart.items.map((item) => {
                  const cartId = item.idVariant ?? item.id;
                  const productHref = `/${locale}/product/${item.id}`;
                  const selectedColor = item.selectedColor ?? item.color[0];
                  const colorOption = item.colorOptions?.find(
                    (option) => option.name === selectedColor,
                  );

                  return (
                    <li className={s.productItem} key={cartId}>
                      <Link href={productHref} className={s.imageLink}>
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          width={180}
                          height={180}
                          className={s.image}
                        />
                      </Link>
                      <div className={s.productDetails}>
                        <div className={s.productTopline}>
                          <div>
                            <Link href={productHref} className={s.productName}>
                              {item.name}
                            </Link>
                            <p className={s.category}>{item.category}</p>
                          </div>
                          <button
                            type="button"
                            className={s.removeButton}
                            onClick={() => removeFromCart(cartId)}
                            aria-label={`Remove ${item.name} from cart`}
                          >
                            <Icon
                              iconName="icon-cross-line"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                        <div className={s.attributes}>
                          <span>
                            Color: {colorOption?.label ?? selectedColor}
                          </span>
                          <span>Size: {item.selectedSize ?? item.size[0]}</span>
                        </div>
                        <div className={s.productBottomline}>
                          <div
                            className={s.quantityControl}
                            aria-label={`Quantity for ${item.name}`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(cartId, item.quantity - 1)
                              }
                              disabled={item.quantity <= 1}
                              aria-label={`Decrease ${item.name} quantity`}
                            >
                              −
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(cartId, item.quantity + 1)
                              }
                              aria-label={`Increase ${item.name} quantity`}
                            >
                              +
                            </button>
                          </div>
                          <p className={s.price}>
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            <aside className={s.summary} aria-labelledby="cart-summary-title">
              <h2 id="cart-summary-title">Summary</h2>
              <div className={s.summaryRow}>
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
              <p className={s.summaryNote}>
                Shipping and taxes are calculated at checkout.
              </p>
              <Link className={s.checkoutLink} href={`/${locale}/checkout`}>
                Checkout
              </Link>
            </aside>
          </div>
        )}
      </main>
    </Container>
  );
}
