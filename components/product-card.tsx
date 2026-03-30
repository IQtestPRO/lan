import Image from "next/image";
import Link from "next/link";

import { AddToCartButton } from "@/components/cart-ui";
import { formatPrice, type Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card__media">
        <span className="product-card__badge">{product.badge}</span>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 720px) 45vw, (max-width: 1180px) 30vw, 22vw"
        />
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span>{product.code}</span>
          <span>{product.summaryTag}</span>
        </div>

        <h3>{product.name}</h3>
        <p>{product.shortDescription}</p>

        <div className="product-card__reviews" aria-label={`Avaliação ${product.rating} de 5`}>
          <span className="stars" aria-hidden="true">
            {"★★★★★"}
          </span>
          <span>
            {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
        </div>

        <div className="product-card__footer">
          <div className="product-card__price-block">
            <strong>{formatPrice(product.price)}</strong>
            <span>Atendimento oficial e consultivo</span>
          </div>

          <div className="product-card__actions">
            <AddToCartButton product={product} label="Adicionar ao pedido" />
            <Link className="button button--small button--ghost" href={`/produto/${product.slug}`}>
              Ver detalhes
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
