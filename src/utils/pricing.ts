export function addRandomness(price: number, lower: number, upper: number): number {
  const delta = Math.random() * (upper - lower) + lower;
  return Math.round((price + delta) * 100) / 100;
}

export function randomDefaultPrice(price: number): number {
  return addRandomness(price, -0.1, 0.1);
}

