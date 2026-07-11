// ========================= src/pages/admin/products/addProduct/AddProduct.jsx (نهائي) =========================
import React, { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import TextInput from './TextInput';
import SelectInput from './SelectInput';
import UploadImage from './UploadImage';
import { useAddProductMutation } from '../../../../redux/features/products/productsApi';
import { useNavigate } from 'react-router-dom';

const categories = [
  { label: 'أختر منتج', value: '' },
  { label: 'المحامص', value: 'المحامص' },
  { label: 'أدوات قهوة', value: 'أدوات قهوة' },
  { label: 'شاي', value: 'شاي' },
];

const ROAST_CATEGORIES = ['المحامص'];

const ROASTERS = [
  { label: 'اختر المحمصة', value: '' },
  { label: 'حصرية وفاخرة', value: 'حصرية وفاخرة' },
  { label: 'الأكثر مبيعًا', value: 'الأكثر مبيعًا' },
  { label: 'قهاوي بمعالجة خاصّة', value: 'قهاوي بمعالجة خاصّة' },
  { label: 'محمصة كريمسون', value: 'محمصة كريمسون' },
  { label: 'محمصة سليك', value: 'محمصة سليك' },
  { label: 'محمصة تيرا بينز', value: 'محمصة تيرا بينز' },
  { label: 'محمصة سراج', value: 'محمصة سراج' },
  { label: 'محمصة سبيريت هب', value: 'محمصة سبيريت هب' },
  { label: 'محمصة روست', value: 'محمصة روست' },
  { label: 'محمصة سرى', value: 'محمصة سرى' },
  { label: 'محمصة مينيمو', value: 'محمصة مينيمو' },
  { label: 'محمصة سقيا', value: 'محمصة سقيا' },
  { label: 'محمصة أزورا', value: 'محمصة أزورا' },
  { label: 'محمصة جولِث', value: 'محمصة جولِث' },
  { label: 'محمصة مُمتد', value: 'محمصة مُمتد' },
  { label: 'محمصة برود ميري', value: 'محمصة برود ميري' },
  { label: 'محمصة صواع', value: 'محمصة صواع' },
  { label: 'محمصة آش', value: 'محمصة آش' },
  { label: 'محمصة الرياض', value: 'محمصة الرياض' },
  { label: 'محمصة أولالا', value: 'محمصة أولالا' },
  { label: 'محمصة ساوث', value: 'محمصة ساوث' },
  { label: 'محمصة كفة', value: 'محمصة كفة' },
  { label: 'محمصة سويل', value: 'محمصة سويل' },
  { label: 'محمصة الفارس الأسود', value: 'محمصة الفارس الأسود' },
  { label: 'محمصة دبليو', value: 'محمصة دبليو' },
  { label: 'محمصة اورو', value: 'محمصة اورو' },
  { label: 'أسطول البن', value: 'أسطول البن' },
  { label: 'محمصة ترايسكل', value: 'محمصة ترايسكل' },
  { label: 'محمصة ريز', value: 'محمصة ريز' },
  { label: 'محمصة جيشا', value: 'محمصة جيشا' },
  { label: 'محمصة كوف', value: 'محمصة كوف' },
  { label: 'محمصة ثري بين', value: 'محمصة ثري بين' },
  { label: 'محمصة سي أند بي', value: 'محمصة سي أند بي' },
  { label: 'محمصة مصنع القهوة', value: 'محمصة مصنع القهوة' },
  { label: 'محمصة أسار', value: 'محمصة أسار' },
  { label: 'محمصة اليوم الثامن', value: 'محمصة اليوم الثامن' },
  { label: 'محمصة هيزم', value: 'محمصة هيزم' },
  { label: 'محمصة سلوب', value: 'محمصة سلوب' },
  { label: 'محمصة روي', value: 'محمصة روي' },
  { label: 'محمصة بريهانت', value: 'محمصة بريهانت' },
];

const AddProduct = () => {
  const { user } = useSelector((state) => state.auth);

  const [product, setProduct] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    oldPrice: '',
    inStock: true,
    size: '',
    weightGrams: '',
    roasterName: '',
  });

  const [image, setImage] = useState([]);
  const [addProduct, { isLoading }] = useAddProductMutation();
  const navigate = useNavigate();

  const isRoastCategory = useMemo(
    () => ROAST_CATEGORIES.includes(product.category),
    [product.category]
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === 'ended' && type === 'checkbox') {
      setProduct((prev) => ({ ...prev, inStock: !checked }));
      return;
    }

    if (name === 'category') {
      const isRoast = ROAST_CATEGORIES.includes(value);

      setProduct((prev) => ({
        ...prev,
        category: value,
        weightGrams: isRoast ? prev.weightGrams : '',
        roasterName: isRoast ? prev.roasterName : '',
      }));
      return;
    }

    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanProduct = {
      ...product,
      name: product.name.trim(),
      category: product.category.trim(),
      description: product.description.trim(),
      price: product.price,
      oldPrice: product.oldPrice,
      size: product.size,
      weightGrams: product.weightGrams.trim(),
      roasterName: product.roasterName.trim(),
    };

    const isRoastForSubmit = ROAST_CATEGORIES.includes(cleanProduct.category);

    const required = {
      'أسم المنتج': cleanProduct.name,
      'صنف المنتج': cleanProduct.category,
      'السعر': cleanProduct.price,
      'الوصف': cleanProduct.description,
      'الصور': image.length > 0,
    };

    if (isRoastForSubmit) {
      required['المحمصة'] = cleanProduct.roasterName;
      required['الوزن'] = cleanProduct.weightGrams;
    }

    const missing = Object.entries(required)
      .filter(([, v]) => !v)
      .map(([k]) => k);

    if (missing.length) {
      alert(`الرجاء ملء الحقول التالية: ${missing.join('، ')}`);
      return;
    }

    try {
      const payload = {
        name: cleanProduct.name,
        category: cleanProduct.category,
        price: cleanProduct.price,
        description: cleanProduct.description,
        oldPrice: cleanProduct.oldPrice,
        inStock: cleanProduct.inStock,
        size: cleanProduct.size,
        image,
        author: user?._id,
        weightGrams: isRoastForSubmit ? cleanProduct.weightGrams : '',
        roasterName: isRoastForSubmit ? cleanProduct.roasterName : '',
      };

      await addProduct(payload).unwrap();

      alert('تمت أضافة المنتج بنجاح');

      setProduct({
        name: '',
        category: '',
        price: '',
        description: '',
        oldPrice: '',
        inStock: true,
        size: '',
        weightGrams: '',
        roasterName: '',
      });

      setImage([]);
      navigate('/shop');
    } catch (err) {
      console.error('Failed to submit product', err);
      alert(err?.data?.message || 'حدث خطأ أثناء إضافة المنتج');
    }
  };

  return (
    <div className="container mx-auto mt-8" dir="rtl">
      <h2 className="text-2xl font-bold mb-6">أضافة منتج جديد</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <TextInput
          label="أسم المنتج"
          name="name"
          placeholder="أكتب أسم المنتج"
          value={product.name}
          onChange={handleChange}
        />

        <SelectInput
          label="صنف المنتج"
          name="category"
          value={product.category}
          onChange={handleChange}
          options={categories}
        />

        {isRoastCategory && (
          <>
            <SelectInput
              label="نوع المحمصة"
              name="roasterName"
              value={product.roasterName}
              onChange={handleChange}
              options={ROASTERS}
            />

            <TextInput
              label="الوزن"
              name="weightGrams"
              type="text"
              placeholder="مثال: 250 جرام"
              value={product.weightGrams}
              onChange={handleChange}
            />
          </>
        )}

        <TextInput
          label="السعر القديم (اختياري)"
          name="oldPrice"
          type="number"
          placeholder="100"
          value={product.oldPrice}
          onChange={handleChange}
        />

        <TextInput
          label="السعر"
          name="price"
          type="number"
          placeholder="50"
          value={product.price}
          onChange={handleChange}
        />

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="ended"
            name="ended"
            checked={!product.inStock}
            onChange={handleChange}
          />
          <label htmlFor="ended">هل انتهى المنتج؟</label>
        </div>

        <UploadImage
          name="image"
          id="image"
          uploaded={image}
          setImage={setImage}
        />

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            وصف المنتج
          </label>
          <textarea
            name="description"
            id="description"
            className="add-product-InputCSS"
            value={product.description}
            placeholder="اكتب وصف المنتج"
            onChange={handleChange}
            rows={4}
          />
        </div>

        <div>
          <button type="submit" className="add-product-btn" disabled={isLoading}>
            {isLoading ? 'جاري الإضافة...' : 'أضف منتج'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;