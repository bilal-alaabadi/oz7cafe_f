// ========================= ShopPage.jsx =========================
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCards from './ProductCards';
import ShopFiltering from './ShopFiltering';
import { useFetchAllProductsQuery } from '../../redux/features/products/productsApi';
import imge from "../../assets/بنر-قهوة.png";

const filters = {
  categories: ['الكل', 'المحامص', 'أدوات قهوة', 'شاي'],
  roasters: [
    'الكل',
    'حصرية وفاخرة',
    'الأكثر مبيعًا',
    'قهاوي بمعالجة خاصّة',
    'محمصة كريمسون',
    'محمصة سليك',
    'محمصة تيرا بينز',
    'محمصة سراج',
    'محمصة سبيريت هب',
    'محمصة روست',
    'محمصة سرى',
    'محمصة مينيمو',
    'محمصة سقيا',
    'محمصة أزورا',
    'محمصة جولِث',
    'محمصة مُمتد',
    'محمصة برود ميري',
    'محمصة صواع',
    'محمصة آش',
    'محمصة الرياض',
    'محمصة أولالا',
    'محمصة ساوث',
    'محمصة كفة',
    'محمصة سويل',
    'محمصة الفارس الأسود',
    'محمصة دبليو',
    'محمصة اورو',
    'أسطول البن',
    'محمصة ترايسكل',
    'محمصة ريز',
    'محمصة جيشا',
    'محمصة كوف',
    'محمصة ثري بين',
    'محمصة سي أند بي',
    'محمصة مصنع القهوة',
    'محمصة أسار',
    'محمصة اليوم الثامن',
    'محمصة هيزم',
    'محمصة سلوب',
    'محمصة روي',
    'محمصة بريهانت',
  ],
};

const ShopPage = () => {
  const [searchParams] = useSearchParams();

  const [filtersState, setFiltersState] = useState({
    category: 'الكل',
    roasterName: 'الكل',
  });

  useEffect(() => {
    const categoryFromURL = searchParams.get('category');
    const roasterFromURL = searchParams.get('roasterName');

    if (categoryFromURL && filters.categories.includes(categoryFromURL)) {
      setFiltersState({
        category: categoryFromURL,
        roasterName:
          roasterFromURL && filters.roasters.includes(roasterFromURL)
            ? roasterFromURL
            : 'الكل',
      });
    }
  }, [searchParams]);

  const [currentPage, setCurrentPage] = useState(1);
  const [ProductsPerPage] = useState(8);

  const { category, roasterName } = filtersState;

  useEffect(() => {
    setCurrentPage(1);
  }, [filtersState]);

  const {
    data: { products = [], totalPages = 1, totalProducts = 0 } = {},
    error,
    isLoading,
  } = useFetchAllProductsQuery({
    category: category !== 'الكل' ? category : undefined,
    roasterName:
      category === 'المحامص' && roasterName !== 'الكل'
        ? roasterName
        : undefined,
    page: currentPage,
    limit: ProductsPerPage,
  });

  const clearFilters = () => {
    setFiltersState({
      category: 'الكل',
      roasterName: 'الكل',
    });
  };

  const handlePageChange = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-8 text-[#c9b09a]">
        جاري تحميل المنتجات...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-500">
        حدث خطأ أثناء تحميل المنتجات.
      </div>
    );
  }

  const startProduct =
    totalProducts === 0 ? 0 : (currentPage - 1) * ProductsPerPage + 1;

  const endProduct = Math.min(
    startProduct + ProductsPerPage - 1,
    totalProducts
  );

  return (
    <>
      {/* Hero Section with Image */}
      <section
        className="relative w-full overflow-hidden bg-[#e2e5e5]"
        style={{ aspectRatio: '16/9' }}
      >
        <img
          src={imge}
          alt="متجر القهوة"
          className="w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center px-4"></h1>
        </div>
      </section>

      {/* Products Section */}
      <section className="section__container py-8" dir="rtl">
        {/* Top Filter مثل الصورة */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-medium text-[#c9b09a]">
              المنتجات / {category}
              {category === 'المحامص' && roasterName !== 'الكل'
                ? ` / ${roasterName}`
                : ''}
            </h3>
          </div>

          <ShopFiltering
            filters={filters}
            filtersState={filtersState}
            setFiltersState={setFiltersState}
            clearFilters={clearFilters}
          />
        </div>

        {/* Products List */}
        <div className="w-full">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium text-[#c9b09a]">
              عرض {startProduct}-{endProduct} من {totalProducts} منتج
            </h3>
          </div>

          {products.length > 0 ? (
            <>
              <ProductCards products={products} />

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-sm text-[#c9b09a]">
                    الصفحة {currentPage} من {totalPages}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className={`px-4 py-2 rounded-md border transition-colors ${
                        currentPage === 1
                          ? 'bg-gray-200 text-gray-500 cursor-not-allowed border-gray-200'
                          : 'border-[#c9b09a] text-[#c9b09a] hover:bg-black hover:text-white'
                      }`}
                    >
                      السابق
                    </button>

                    <div className="flex gap-1">
                      {[...Array(totalPages)].map((_, index) => {
                        const active = currentPage === index + 1;

                        return (
                          <button
                            key={index}
                            onClick={() => handlePageChange(index + 1)}
                            className={`w-10 h-10 flex items-center justify-center rounded-md border transition-colors ${
                              active
                                ? 'bg-[#c9b09a] text-white border-[#c9b09a]'
                                : 'border-[#c9b09a] text-[#c9b09a] bg-white hover:bg-[#c9b09a] hover:text-white'
                            }`}
                          >
                            {index + 1}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className={`px-4 py-2 rounded-md border transition-colors ${
                        currentPage === totalPages
                          ? 'bg-gray-200 text-gray-500 cursor-not-allowed border-gray-200'
                          : 'border-[#c9b09a] text-[#c9b09a] hover:bg-black hover:text-white'
                      }`}
                    >
                      التالي
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-sm">
              <p className="text-lg text-[#c9b09a]">
                لا توجد منتجات متاحة حسب الفلتر المحدد
              </p>

              <button
                onClick={clearFilters}
                className="mt-4 px-4 py-2 bg-[#c9b09a] text-white rounded-md transition-colors"
              >
                عرض جميع المنتجات
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default ShopPage;