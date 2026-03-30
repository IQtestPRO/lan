"use client";

import Link from "next/link";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { formatPrice, type Product } from "@/lib/products";
import { createWhatsAppLink } from "@/lib/site-content";

type CartItem = {
  id: string;
  slug: string;
  name: string;
  code: string;
  shortDescription: string;
  price: number;
  image: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  open: boolean;
  totalItems: number;
  subtotal: number;
  addItem: (product: Product) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  setOpen: (open: boolean) => void;
};

type CartButtonProps = {
  className?: string;
  label?: string;
};

type AddToCartButtonProps = {
  product: Product;
  label?: string;
  variant?: "primary" | "ghost";
};

type CartLineProps = {
  item: CartItem;
  removeArmed: boolean;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
};

const storageKey = "landerlan-revamp-cart";

const CartContext = createContext<CartContextValue | null>(null);

function buildClassName(...tokens: Array<string | false | null | undefined>) {
  return tokens.filter(Boolean).join(" ");
}

function buildQuoteMessage(items: CartItem[]) {
  const lines = items.map(
    (item) =>
      `- ${item.name} (${item.code}) x${item.quantity} - ${formatPrice(item.price * item.quantity)}`
  );

  return `Olá! Quero finalizar este pedido:%0A%0A${lines.join("%0A")}%0A%0ATotal: ${formatPrice(
    items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )}`;
}

function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}

function CartLine({ item, removeArmed, onIncrease, onDecrease, onRemove }: CartLineProps) {
  return (
    <article className="cart-row">
      <img src={item.image} alt={item.name} />

      <div className="cart-row__meta">
        <strong>{item.name}</strong>
        <span>{item.code}</span>
        <small>{item.shortDescription}</small>
      </div>

      <div className="cart-row__controls">
        <div className="quantity-pill" aria-label={`Quantidade de ${item.name}`}>
          <button type="button" className="quantity-button" onClick={onDecrease} aria-label="Diminuir">
            -
          </button>
          <span>{item.quantity}</span>
          <button type="button" className="quantity-button" onClick={onIncrease} aria-label="Aumentar">
            +
          </button>
        </div>

        <button
          type="button"
          className={buildClassName("text-button", removeArmed && "text-button--danger")}
          onClick={onRemove}
        >
          {removeArmed ? "Remover este item do pedido?" : "Remover item"}
        </button>
      </div>
    </article>
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) {
      return;
    }

    try {
      setItems(JSON.parse(raw) as CartItem[]);
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      items,
      open,
      subtotal,
      totalItems,
      addItem(product) {
        setItems((current) => {
          const existing = current.find((item) => item.id === product.id);
          if (existing) {
            return current.map((item) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            );
          }

          return [
            ...current,
            {
              id: product.id,
              slug: product.slug,
              name: product.name,
              code: product.code,
              shortDescription: product.shortDescription,
              price: product.price,
              image: product.image,
              quantity: 1,
            },
          ];
        });
      },
      removeItem(id) {
        setItems((current) => current.filter((item) => item.id !== id));
      },
      updateQuantity(id, quantity) {
        if (quantity <= 0) {
          setItems((current) => current.filter((item) => item.id !== id));
          return;
        }

        setItems((current) =>
          current.map((item) => (item.id === id ? { ...item, quantity } : item))
        );
      },
      clearCart() {
        setItems([]);
      },
      setOpen,
    };
  }, [items, open]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

export function CartButton({ className, label = "Carrinho" }: CartButtonProps) {
  const { totalItems, setOpen } = useCart();

  return (
    <button
      type="button"
      className={buildClassName("cart-button", className)}
      onClick={() => setOpen(true)}
    >
      {label}
      <span className="cart-count">{totalItems}</span>
    </button>
  );
}

export function AddToCartButton({
  product,
  label = "Adicionar",
  variant = "primary",
}: AddToCartButtonProps) {
  const { addItem, setOpen } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      className={buildClassName(
        "button",
        "button--small",
        variant === "ghost" && "button--ghost"
      )}
      onClick={() => {
        addItem(product);
        setAdded(true);
        setOpen(true);
        window.setTimeout(() => setAdded(false), 1200);
      }}
    >
      {added ? "Adicionado" : label}
    </button>
  );
}

function CartDrawer() {
  const { items, open, totalItems, removeItem, subtotal, setOpen, updateQuantity, clearCart } =
    useCart();
  const [pendingRemoveId, setPendingRemoveId] = useState<string | null>(null);
  const [pendingClear, setPendingClear] = useState(false);

  useEffect(() => {
    if (!open) {
      setPendingRemoveId(null);
      setPendingClear(false);
    }
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        className="cart-overlay"
        aria-label="Fechar carrinho"
        onClick={() => setOpen(false)}
      />

      <aside className="cart-drawer" aria-label="Resumo do carrinho">
        <div className="cart-drawer__handle" aria-hidden="true" />

        <div className="cart-drawer__header">
          <div>
            <strong>Seu pedido</strong>
            <span>{items.length ? `${totalItems} item(ns)` : "Sem itens no momento"}</span>
          </div>
          <div className="cart-drawer__header-actions">
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setPendingClear(false);
                setOpen(false);
              }}
            >
              Fechar
            </button>
          </div>
        </div>

        {items.length ? (
          <>
            <div className="cart-drawer__body">
              <div className="cart-list">
                {items.map((item) => (
                  <CartLine
                    key={item.id}
                    item={item}
                    removeArmed={pendingRemoveId === item.id}
                    onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
                    onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
                    onRemove={() => {
                      if (pendingRemoveId === item.id) {
                        removeItem(item.id);
                        setPendingRemoveId(null);
                        return;
                      }

                      setPendingRemoveId(item.id);
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="cart-summary cart-summary--sticky">
              <div className="cart-summary__line">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <div className="trust-list">
                <span>Atendimento oficial</span>
                <span>Resumo enviado no WhatsApp</span>
                <span>Confirmação consultiva</span>
              </div>

              <div className="button-row">
                <Link className="button" href="/checkout" onClick={() => setOpen(false)}>
                  Ir para checkout
                </Link>
                <a
                  className="button button--ghost"
                  href={createWhatsAppLink(buildQuoteMessage(items))}
                  target="_blank"
                  rel="noreferrer"
                >
                  Solicitar atendimento oficial
                </a>
              </div>

              <button
                type="button"
                className={buildClassName("text-button", pendingClear && "text-button--danger")}
                onClick={() => {
                  if (pendingClear) {
                    clearCart();
                    setPendingClear(false);
                    return;
                  }

                  setPendingClear(true);
                }}
              >
                {pendingClear ? "Limpar todos os itens do pedido?" : "Limpar pedido"}
              </button>
            </div>
          </>
        ) : (
          <div className="empty-cart">
            <strong>Seu pedido ainda não começou</strong>
            <p>
              Volte ao catálogo, escolha os itens e monte seu pedido para receber atendimento
              oficial.
            </p>
            <Link className="button" href="/#produtos" onClick={() => setOpen(false)}>
              Explorar produtos
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}

export function CheckoutSummary() {
  const { items, subtotal, totalItems, updateQuantity, removeItem, clearCart } = useCart();
  const [pendingRemoveId, setPendingRemoveId] = useState<string | null>(null);
  const [pendingClear, setPendingClear] = useState(false);

  if (!items.length) {
    return (
      <div className="empty-cart empty-cart--page">
        <strong>Seu pedido ainda não começou</strong>
        <p>
          Volte ao catálogo, escolha os itens e monte seu pedido para receber atendimento oficial.
        </p>
        <Link className="button" href="/#produtos">
          Explorar produtos
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="checkout-shell">
        <div className="checkout-shell__main">
          <div className="cart-list cart-list--checkout">
            {items.map((item) => (
              <CartLine
                key={item.id}
                item={item}
                removeArmed={pendingRemoveId === item.id}
                onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
                onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
                onRemove={() => {
                  if (pendingRemoveId === item.id) {
                    removeItem(item.id);
                    setPendingRemoveId(null);
                    return;
                  }

                  setPendingRemoveId(item.id);
                }}
              />
            ))}
          </div>

          <section className="panel checkout-support">
            <h3>O que acontece depois</h3>
            <div className="trust-list trust-list--stacked">
              <span>Atendimento oficial responde com o resumo do pedido.</span>
              <span>Os itens seguem com confirmação consultiva no WhatsApp.</span>
              <span>Preço final e disponibilidade são validados no fechamento.</span>
            </div>
          </section>
        </div>

        <aside className="panel checkout-sidebar">
          <h3>Resumo do pedido</h3>
          <div className="panel-list">
            <div className="cart-summary__line">
              <span>Itens</span>
              <strong>{totalItems}</strong>
            </div>
            <div className="cart-summary__line">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <div className="cart-summary__line">
              <span>Fluxo</span>
              <strong>Checkout consultivo</strong>
            </div>
          </div>

          <div className="button-row">
            <a
              className="button"
              href={createWhatsAppLink(buildQuoteMessage(items))}
              target="_blank"
              rel="noreferrer"
            >
              Solicitar atendimento oficial
            </a>
            <button
              type="button"
              className={buildClassName("button", "button--ghost", pendingClear && "button--danger")}
              onClick={() => {
                if (pendingClear) {
                  clearCart();
                  setPendingClear(false);
                  return;
                }

                setPendingClear(true);
              }}
            >
              {pendingClear ? "Confirmar limpeza do pedido" : "Limpar pedido"}
            </button>
          </div>
        </aside>
      </div>

      <div className="checkout-sticky-bar">
        <div>
          <span>Total</span>
          <strong>{formatPrice(subtotal)}</strong>
        </div>
        <a
          className="button"
          href={createWhatsAppLink(buildQuoteMessage(items))}
          target="_blank"
          rel="noreferrer"
        >
          Solicitar atendimento oficial
        </a>
      </div>
    </>
  );
}
