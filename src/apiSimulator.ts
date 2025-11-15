import { NetworkError, DataError } from "./errors";

export const fetchProductCatalog = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const fail = Math.random() < 0.2;
      if (fail) return reject(new NetworkError("Failed to fetch product catalog"));

      resolve([
        { id: 1, name: "Laptop", price: 1200 },
        { id: 2, name: "Headphones", price: 200 }
      ]);
    }, 1000);
  });
};

export const fetchProductReviews = (productId: number) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const fail = Math.random() < 0.25;
      if (fail) return reject(new DataError(`Failed to fetch reviews for product ID ${productId}`));

      resolve([
        { productId, review: "Great product!" },
        { productId, review: "Could be better" }
      ]);
    }, 1500);
  });
};

export const fetchSalesReport = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const fail = Math.random() < 0.25;
      if (fail) return reject(new NetworkError("Failed to fetch sales report"));

      resolve({
        totalSales: 50000,
        unitsSold: 350,
        averagePrice: 142.8
      });
    }, 1000);
  });
};
