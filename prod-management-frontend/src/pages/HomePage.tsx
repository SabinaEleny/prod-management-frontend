import { useState, useEffect } from 'react';
import { fetchProducts, type Product } from '../services/productService';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setIsLoading(true);
        const response = await fetchProducts(currentPage);
        setProducts(response.products);
        setTotalPages(response.totalPages);
      } catch (err) {
        setError('Could not load products.');
        console.error("Failed to load products:", err);
      } finally {
        setIsLoading(false);
      }
    };
    loadProducts();
  }, [currentPage]);

  const goToNextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const goToPrevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  if (isLoading) {
    return <div className="text-center p-10">Loading products...</div>;
  }
  if (error) {
    return <div className="text-center p-10 text-[var(--destructive)]">{error}</div>;
  }

  return (
    <div className="flex flex-col w-full">
      <h1 className="text-3xl font-bold mb-6 text-[var(--foreground)]">Our Products</h1>
      {products.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-auto pt-8">
            <button
              onClick={goToPrevPage}
              disabled={currentPage === 1}
              className="px-4 py-2 font-semibold rounded-md transition-colors bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 disabled:bg-[var(--muted)] disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="font-bold text-[var(--foreground)]">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="px-4 py-2 font-semibold rounded-md transition-colors bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 disabled:bg-[var(--muted)] disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <p>No products found.</p>
      )}
    </div>
  );
};

export default HomePage;