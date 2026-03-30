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

const storageKey = "landerlan-revamp-cart";

const CartContext = createContext<CartContextValue | null>(null);

function buildQuoteMessage(items: CartItem[]) {
  const lines = items.map(
    (item) =>
      `- ${item.name} (${item.code}) x${item.quantity} — ${formatPrice(item.price * item.quantity)}`
  );

  return `Olá! Quero finalizar este pedido:%0A%0A${lines.join("%0A")}%0A%0ATotal: ${formatPrice(
    items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )}`;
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

function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}

export function CartButton() {
  const { totalItems, setOpen } = useCart();

  return (
    <button type="button" className="cart-button" onClick={() => setOpen(true)}>
      Carrinho
      <span className="cart-count">{totalItems}</span>
    </button>
  );
}

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem, setOpen } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      className="button button--small"
      onClick={() => {
        addItem(product);
        setAdded(true);
        setOpen(true);
        window.setTimeout(() => setAdded(false), 1200);
      }}
    >
      {added ? "Adicionado" : "Adicionar"}
    </button>
  );
}

function CartDrawer() {
  const { items, open, removeItem, subtotal, setOpen, updateQuantity, clearCart } = useCart();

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
        <div className="cart-drawer__header">
          <div>
            <strong>Seu carrinho</strong>
            <span>{items.length ? `${items.length} item(ns)` : "Sem itens"}</span>
          </div>
          <div className="cart-drawer__header-actions">
            {items.length ? (
              <button type="button" className="button button--ghost button--small" onClick={clearCart}>
                Limpar
              </button>
            ) : null}
            <button
              type="button"
              className="button button--ghost button--small"
              onClick={() => setOpen(false)}
            >
              Fechar
            </button>
          </div>
        </div>

        {items.length ? (
          <>
            <div className="cart-list">
              {items.map((item) => (
                <article key={item.id} className="cart-row">
                  <img src={item.image} alt={item.name} />

                  <div className="cart-row__meta">
                    <strong>{item.name}</strong>
                    <span>{item.code}</span>
                    <small>{formatPrice(item.price)}</small>
                  </div>

                  <div className="cart-row__controls">
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      +
                    </button>
                    <button type="button" onClick={() => removeItem(item.id)}>
                      Remover
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="cart-summary">
              <div>
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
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
                  Fechar via WhatsApp
                </a>
              </div>
            </div>
          </>
        ) : (
          <div className="empty-cart">
            <strong>Seu carrinho está vazio.</strong>
            <p>Adicione produtos para continuar a jornada de checkout.</p>
            <Link className="button" href="/#produtos" onClick={() => setOpen(false)}>
              Ver produtos
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}

export function CheckoutSummary() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  if (!items.length) {
    return (
      <div className="empty-cart empty-cart--page">
        <strong>Carrinho vazio.</strong>
        <p>Volte ao catálogo e selecione os produtos que deseja orçar.</p>
        <Link className="button" href="/#produtos">
          Ir para produtos
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-shell">
      <div className="cart-list">
        {items.map((item) => (
          <article key={item.id} className="cart-row">
            <img src={item.image} alt={item.name} />

            <div className="cart-row__meta">
              <strong>{item.name}</strong>
              <span>{item.code}</span>
              <small>{item.shortDescription}</small>
            </div>

            <div className="cart-row__controls">
              <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                -
              </button>
              <span>{item.quantity}</span>
              <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                +
              </button>
              <button type="button" onClick={() => removeItem(item.id)}>
                Remover
              </button>
            </div>
          </article>
        ))}
      </div>

      <aside className="panel">
        <h3>Resumo do pedido</h3>
        <div className="panel-list">
          <div className="cart-summary__line">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          <div className="cart-summary__line">
            <span>Forma de fechamento</span>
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
            Finalizar no WhatsApp
          </a>
          <button type="button" className="button button--ghost" onClick={clearCart}>
            Limpar pedido
          </button>
        </div>
      </aside>
    </div>
  );
}
