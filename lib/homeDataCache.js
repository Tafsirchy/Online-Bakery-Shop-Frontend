import axios from '@/lib/axios';

const TTL_MS = 60 * 1000; // 60s client-side cache for fast repeat views
const cache = new Map();
const inflight = new Map();

function cachedGet(url) {
  const now = Date.now();
  const hit = cache.get(url);
  if (hit && now - hit.time < TTL_MS) {
    return Promise.resolve(hit.data);
  }
  if (inflight.has(url)) {
    return inflight.get(url);
  }
  const req = axios
    .get(url)
    .then((res) => {
      cache.set(url, { time: Date.now(), data: res.data });
      return res.data;
    })
    .finally(() => {
      inflight.delete(url);
    });
  inflight.set(url, req);
  return req;
}

export const getPublicCategories = () => cachedGet('/categories');
export const getPublicCoupons = () => cachedGet('/coupons/public');
export const getGlobalOfferProducts = () => cachedGet('/products?isGlobalOffer=true&limit=20&select=name,category,price,discountPrice,images,isGlobalOffer');
export const getFeaturedProducts = () => cachedGet('/products?isFeatured=true&limit=4&select=name,category,price,discountPrice,images,averageRating,stock');
export const getLatestProducts = () => cachedGet('/products?limit=4&select=name,category,price,discountPrice,images,averageRating,stock');

export function clearHomeDataCache() {
  cache.clear();
}
