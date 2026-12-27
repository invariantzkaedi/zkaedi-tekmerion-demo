export const WIDGET_VERSION = "1.0.0";

export function sum(values) {
  if (!Array.isArray(values)) {
    throw new TypeError("Expected an array of numbers");
  }
  return values.reduce((acc, n) => {
    if (typeof n !== "number" || !Number.isFinite(n)) {
      throw new TypeError("All items must be finite numbers");
    }
    return acc + n;
  }, 0);
}
