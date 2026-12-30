'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { toast } from 'react-toastify';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function ProductCard({ product }) {
  const { addToCart } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const router = useRouter();
  const liked = isInWishlist(product._id);
  const inStock = Number(product.stock || 0) > 0;
  const discountPercent =
    product.discountPrice > 0 && product.price > 0
      ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
      : 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    const added = addToCart(product);
    if (!added) {
      toast.error(inStock ? 'This item could not be added right now.' : 'This item is currently out of stock.');
      return;
    }
    toast.success(`${product.name} added to cart`);
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    const added = addToCart(product);
    if (!added) {
      toast.error('This item is currently out of stock.');
      return;
    }
    router.push('/checkout');
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="bg-surface-elevated rounded-2xl shadow-soft border border-border overflow-hidden group flex flex-col h-full"
    >
      {/* Image container */}
      <div className="aspect-[4/3] bg-cream-highlight relative overflow-hidden shrink-0">
        <Link href={`/product/${product._id}`} className="w-full h-full block relative">
          {product.images?.[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground font-serif text-sm">
              Freshly Baked
            </div>
          )}
        </Link>

        {/* Offer badge */}
        {discountPercent > 0 && (
          <div className="absolute top-3 left-3 bg-sage text-cream px-2.5 py-1 rounded-full text-xs font-bold shadow-sm pointer-events-none z-10">
            {discountPercent}% Off
          </div>
        )}

        {/* Wishlist button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={liked ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={liked}
          className="absolute top-2.5 right-2.5 w-11 h-11 bg-surface-elevated/95 backdrop-blur-sm rounded-full flex items-center justify-center text-brown hover:text-destructive transition-colors shadow-sm z-10"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${liked ? 'fill-destructive text-destructive' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="p-3.5 md:p-4 flex flex-col flex-grow space-y-2">
        {/* Title and rating */}
        <div className="flex justify-between items-start gap-2">
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground font-medium mb-0.5 truncate">{product.category}</p>
            <Link href={`/product/${product._id}`}>
              <h3 className="text-sm md:text-base font-serif text-brown font-bold leading-snug line-clamp-1 hover:text-caramel-text transition-colors">
                {product.name}
              </h3>
            </Link>
          </div>
          <div className="flex items-center gap-1 text-xs text-brown bg-cream-highlight px-2 py-1 rounded-lg shrink-0 border border-border">
            <Star className="w-3 h-3 fill-caramel text-caramel-text" aria-hidden="true" />
            <span className="font-semibold">{product.averageRating || 0}</span>
          </div>
        </div>

        {/* Pricing */}
        <div className="flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            {product.discountPrice > 0 ? (
              <>
                <span className="text-base font-bold text-brown">৳{product.discountPrice}</span>
                <span className="text-xs text-muted-foreground line-through">৳{product.price}</span>
              </>
            ) : (
              <span className="text-base font-bold text-brown">৳{product.price}</span>
            )}
          </div>
          <span className={`text-xs font-medium ${inStock ? 'text-muted-foreground' : 'text-destructive'}`}>
            {inStock ? `${product.stock} left` : 'Out of stock'}
          </span>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 pt-1 mt-auto">
          <Button
            type="button"
            onClick={handleBuyNow}
            disabled={!inStock}
            className="flex-grow bg-brown hover:bg-brown-hover text-cream rounded-xl h-11 font-semibold text-xs md:text-sm transition-colors border-none disabled:opacity-50"
          >
            {inStock ? 'Buy Now' : 'Sold Out'}
          </Button>
          <Button
            type="button"
            onClick={handleAddToCart}
            disabled={!inStock}
            size="icon"
            aria-label={`Add ${product.name} to cart`}
            className="rounded-xl bg-sage hover:bg-brown text-cream h-11 w-11 shrink-0 transition-colors shadow-sm border-none disabled:opacity-50"
          >
            <ShoppingCart className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
