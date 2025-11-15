"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchSalesReport = exports.fetchProductReviews = exports.fetchProductCatalog = void 0;
const errors_1 = require("./errors");
const fetchProductCatalog = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const fail = Math.random() < 0.2;
            if (fail)
                return reject(new errors_1.NetworkError("Failed to fetch product catalog"));
            resolve([
                { id: 1, name: "Laptop", price: 1200 },
                { id: 2, name: "Headphones", price: 200 }
            ]);
        }, 1000);
    });
};
exports.fetchProductCatalog = fetchProductCatalog;
const fetchProductReviews = (productId) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const fail = Math.random() < 0.25;
            if (fail)
                return reject(new errors_1.DataError(`Failed to fetch reviews for product ID ${productId}`));
            resolve([
                { productId, review: "Great product!" },
                { productId, review: "Could be better" }
            ]);
        }, 1500);
    });
};
exports.fetchProductReviews = fetchProductReviews;
const fetchSalesReport = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const fail = Math.random() < 0.25;
            if (fail)
                return reject(new errors_1.NetworkError("Failed to fetch sales report"));
            resolve({
                totalSales: 50000,
                unitsSold: 350,
                averagePrice: 142.8
            });
        }, 1000);
    });
};
exports.fetchSalesReport = fetchSalesReport;
//# sourceMappingURL=apiSimulator.js.map