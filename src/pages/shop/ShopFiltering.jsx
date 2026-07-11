// ========================= ShopFiltering.jsx =========================
import React from 'react';

const ShopFiltering = ({ filters, filtersState, setFiltersState, clearFilters }) => {
  const handleCategoryChange = (category) => {
    setFiltersState({
      ...filtersState,
      category,
      roasterName: 'الكل',
    });
  };

  const handleRoasterChange = (roaster) => {
    setFiltersState({
      ...filtersState,
      roasterName: roaster,
    });
  };

  return (
    <div className="w-full" dir="rtl">
      {/* الفئات الرئيسية */}
      <div className="w-full overflow-x-auto pb-2">
        <div className="flex items-center gap-2 min-w-max justify-end">
          {filters.categories.map((category) => {
            const active = filtersState.category === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`px-5 py-3 rounded-md text-sm md:text-base whitespace-nowrap transition-all duration-200 ${
                  active
                    ? 'bg-[#c9b09a] text-white shadow-sm'
                    : 'bg-[#f4f4f4] text-[#2b2b2b] hover:bg-[#c9b09a] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}

          {(filtersState.category !== 'الكل' || filtersState.roasterName !== 'الكل') && (
            <button
              type="button"
              onClick={clearFilters}
              className="px-5 py-3 rounded-md text-sm md:text-base whitespace-nowrap bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all duration-200"
            >
              مسح الفلاتر
            </button>
          )}
        </div>
      </div>

      {/* فلتر المحامص */}
      {filtersState.category === 'المحامص' && (
        <div className="w-full overflow-x-auto mt-3 pb-2">
          <div className="flex items-center gap-2 min-w-max justify-end">
            {filters.roasters.map((roaster) => {
              const active = filtersState.roasterName === roaster;

              return (
                <button
                  key={roaster}
                  type="button"
                  onClick={() => handleRoasterChange(roaster)}
                  className={`px-5 py-3 rounded-md text-sm md:text-base whitespace-nowrap transition-all duration-200 ${
                    active
                      ? 'bg-[#c9b09a] text-white shadow-sm'
                      : 'bg-[#f4f4f4] text-[#2b2b2b] hover:bg-[#c9b09a] hover:text-white'
                  }`}
                >
                  {roaster}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopFiltering;