import {
  fetchProductCatalog,
  fetchProductReviews,
  fetchSalesReport
} from "./apiSimulator";
import { retryPromise } from "./retryPromise";

console.log("Starting API requests...\n");

retryPromise(fetchProductCatalog, 3, 1000)
  .then((products) => {
    console.log("Product Catalog:", products);

    return Promise.all(
      products.map((p) =>
        retryPromise(() => fetchProductReviews(p.id), 3, 1000)
      )
    ).then((reviews) => ({ products, reviews }));
  })
  .then((data) => {
    console.log("\nProduct Reviews:", data.reviews);
    return retryPromise(fetchSalesReport, 3, 1000);
  })
  .then((salesReport) => {
    console.log("\nSales Report:", salesReport);
  })
  .catch((error) => {
    console.error("\n❌ Error encountered:", error);
  })
  .finally(() => {
    console.log("\nAll API attempts completed.");
  });
