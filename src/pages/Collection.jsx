import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';
const Collection = () => {
  const { products,searchQuery,showSearch } = useContext(ShopContext);
  const [showFilters, setShowFilters] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);

  const [category, setCategory] = useState([]);
  const [subcategory, setSubcategory] = useState([]);
  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value));
    }
    else {
      setCategory(prev => [...prev, e.target.value]);
    }
  }

  const toggleSubCategory = (e) => {
    if (subcategory.includes(e.target.value)) {
      setSubcategory(prev => prev.filter(item => item !== e.target.value));
    }
    else {
      setSubcategory(prev => [...prev, e.target.value]);
    }
  }
  const applyFilters = () => {
    let filteredProducts = products.slice();
    if(showSearch&&searchQuery){
      filteredProducts = filteredProducts.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (category.length > 0) {
      filteredProducts = filteredProducts.filter(product => category.includes(product.category));
    }
    if (subcategory.length > 0) {
      filteredProducts = filteredProducts.filter(product =>
         subcategory.includes(product.subCategory));
    }
    setFilterProducts(filteredProducts);
  }
  const [sortType, setSortType] = useState('relavent');
  const sortProduct = ()=>{
  let copyProducts = filterProducts.slice();
    switch(sortType){
      case 'low-high':
        setFilterProducts(copyProducts.sort((a, b) => a.price - b.price));
        break;
      case 'high-low':
        setFilterProducts(copyProducts.sort((a, b) => b.price - a.price));
        break;
     default:
      applyFilters();
        break;     
    }
  }
useEffect(() => {
    sortProduct()
  }, [sortType ]);
  useEffect(() => {applyFilters();},[ category, subcategory,searchQuery,showSearch ]);
  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10
        border-t '>
      <div className='min-w-60 '>

        <p onClick={() => setShowFilters(!showFilters)} className='my-2 text-xl flex items-center cursor-pointer gap-2 '>FILTERS
          <img src={assets.dropdown_icon} className={`h-3 sm:hidden ${showFilters ? 'rotate-90' : ''}`} alt="" />
        </p>
        {/* categor */}
        <div className={`border   
   border-gray-300 pl-5 py-3 mt-8 ${showFilters ? '' : 'hidden'}  sm:block`}>
          <p className='mb-3 text--sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col   gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3' value={'Men'} onChange={toggleCategory} />Men
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3' value={'Women'} onChange={toggleCategory} />Women
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3' value={'Kids'} onChange={toggleCategory} />Kids
            </p>
          </div>
        </div>

        {/* Subcategory */}
        <div className={`border   
   border-gray-300 pl-5 py-3 my-5 ${showFilters ? '' : 'hidden'}  sm:block`}>
          <p className='mb-3 text--sm font-medium'>TYPE</p>
          <div className='flex flex-col   gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3' onChange={toggleSubCategory} value={'Topwear'} /> Topwear
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3' onChange={toggleSubCategory} value={'Bottomwear'} /> Bottomwear
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3 ' onChange={toggleSubCategory} value={'Winterwear'} /> Winterwear
            </p>
          </div>
        </div>

      </div>

      {/* right side */}

      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={'All'} text2={'COLLECTIONS'} />
          {/* prodcuts sort */}
          <select onChange={(e)=>setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
            <option  value="relavent">Sort by: Relavant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>
        {/* Map Products */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4
         gap-4 gap-y-6'>
          {
            filterProducts.map((product, index) => (
              <ProductItem key={index} id={product._id}
                name={product.name} price={product.price} image={product.image} />
            ))
          }

        </div>
      </div>
    </div>
  )
}

export default Collection
