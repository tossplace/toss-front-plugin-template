const CART_KEY = 'kiosk-cart';
const EMPTY_CART = { membershipIds: [], itemIds: [], pointUsed: 0, paymentKey: null };

async function getCart() {
  const item = await sdk.storage.get({ key: CART_KEY });
  const saved = item && item.value != null ? JSON.parse(item.value) : null;
  return Object.assign({}, EMPTY_CART, saved);
}

async function setCart(currentCart) {
  const cart = Object.assign(await getCart(), currentCart);
  await sdk.storage.set({ key: CART_KEY, value: JSON.stringify(cart) });
  return cart;
}

async function resetCart() {
  return setCart(EMPTY_CART);
}

async function clearCart() {
  await sdk.storage.remove({ key: CART_KEY });
}

const getCartItemLines = (cart) => cart.membershipIds.concat(cart.itemIds).map(findItem).filter(Boolean);

const getCartTotalPrice = (cart) => getCartItemLines(cart).reduce((sum, item) => sum + item.price, 0);

const checkUsePointEnable = (cart, points) => points > 0 && getCartTotalPrice(cart) > 0;
