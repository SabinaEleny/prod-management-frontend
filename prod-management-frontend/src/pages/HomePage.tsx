import { useState, useEffect, useMemo } from 'react';
import { fetchProducts, createProduct, updateProduct, type Product } from '../services/productService';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../hooks/useAuth';
import ProductModal from '../components/ProductModal';
import { PlusCircle } from 'lucide-react';

type SortOption = 'asc' | 'desc' | '';

const HomePage = () => {
  const { user } = useAuth();
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const isAdmin = user?.role === 'admin';

  const [currentPage, setCurrentPage] = useState(1);
  const [category, setCategory] = useState('');
  const [sortByPrice, setSortByPrice] = useState<SortOption>('');

  const ITEMS_PER_PAGE = 8;

  const loadAllProducts = async () => {
    try {
      const response = await fetchProducts();
      setAllProducts(response.products);
    } catch (err) {
      setError('Could not load products.');
      console.error('Failed to load products:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setIsLoading(true);
    loadAllProducts();
  }, []);

  const handleOpenModalForEdit = (product: Product) => {
    setProductToEdit(product);
    setIsModalOpen(true);
  };

  const handleOpenModalForAdd = () => {
    setProductToEdit(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setProductToEdit(null);
  };

  const handleSaveProduct = async (productData: Omit<Product, '_id'> | Product) => {
    try {
      if ('_id' in productData) {
        await updateProduct(productData._id, productData);
      } else {
        await createProduct(productData);
      }
      await loadAllProducts();
      handleCloseModal();
    } catch (saveError) {
      console.error("Failed to save product:", saveError);
      alert("Error saving product. Please check console.");
    }
  };

  const categories = useMemo(() => {
    const unique = new Set(allProducts.map(p => p.category));
    return Array.from(unique);
  }, [allProducts]);

  const filteredAndSorted = useMemo(() => {
    let p = [...allProducts];
    if (category) p = p.filter(x => x.category === category);
    if (sortByPrice === 'asc') p.sort((a, b) => a.price - b.price);
    else if (sortByPrice === 'desc') p.sort((a, b) => b.price - a.price);
    return p;
  }, [allProducts, category, sortByPrice]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / ITEMS_PER_PAGE));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAndSorted.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredAndSorted, currentPage]);

  const goNext = () => setCurrentPage(p => Math.min(p + 1, totalPages));
  const goPrev = () => setCurrentPage(p => Math.max(p - 1, 1));

  if (isLoading) return <div className="text-center p-10">Loading products...</div>;
  if (error) return <div className="text-center p-10 text-[var(--destructive)]">{error}</div>;

  return (
    <>
      <div className="flex flex-col">
        <main className="px-6 py-2 flex-grow-0">
          <div className="flex items-center gap-4 flex-wrap mb-6">
            <h1 className="text-3xl font-bold text-[var(--foreground)] mr-auto">Our Products</h1>
            <select
              value={category}
              onChange={(e) => { setCategory(e.target.value); setCurrentPage(1); }}
              className="w-[220px] bg-[var(--card)] border border-[var(--border)] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
            >
              <option value="">All Categories</option>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <select
              value={sortByPrice}
              onChange={(e) => { setSortByPrice(e.target.value as SortOption); setCurrentPage(1); }}
              className="w-[220px] bg-[var(--card)] border border-[var(--border)] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
            >
              <option value="">Sort by</option>
              <option value="asc">Price: Low to High</option>
              <option value="desc">Price: High to Low</option>
            </select>
            {isAdmin && (
              <button onClick={handleOpenModalForAdd} className="flex items-center gap-2 px-4 py-2 font-semibold rounded-md transition-colors bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90">
                <PlusCircle size={20} />
                Add
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-6">
            {paginated.length > 0 ? (
              paginated.map(p => (
                <div key={p._id} className="w-[320px]">
                  <ProductCard product={p} onEdit={() => handleOpenModalForEdit(p)} onProductsChange={loadAllProducts} />
                </div>
              ))
            ) : (
              <div className="w-full text-center py-10"><p>No products found for the selected criteria.</p></div>
            )}
          </div>
        </main>

        <footer className="mt-auto flex justify-center items-center gap-4 py-6">
          <button
            onClick={goPrev}
            disabled={currentPage === 1}
            className="px-4 py-2 font-semibold rounded-md transition-colors bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 disabled:bg-[var(--muted)] disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span className="font-bold text-[var(--foreground)]">
              Page {currentPage} of {totalPages}
            </span>
          <button
            onClick={goNext}
            disabled={currentPage >= totalPages}
            className="px-4 py-2 font-semibold rounded-md transition-colors bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 disabled:bg-[var(--muted)] disabled:cursor-not-allowed"
          >
            Next
          </button>
        </footer>
      </div>
      <ProductModal isOpen={isModalOpen} onClose={handleCloseModal} onSave={handleSaveProduct} productToEdit={productToEdit} />
    </>
  );
}

export default HomePage;