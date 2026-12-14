import image from '../assets/iphone-18-pro-max-burgundy-cutout.png'
const ProductCard = () => {
  return (
    <div className="group w-[285px] max-w-full rounded-3xl bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,0.08)] mb-[20px]">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-emerald-100 p-[20px]">
        <img
          src={image}
          alt="Яблоки"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="px-1 pt-3">
        <h3 className="text-base font-semibold text-gray-900">iPhone 18 pro max</h3>
        <p className="mt-0.5 text-sm text-gray-500">512GB· Burgundy</p>

        <div className="mt-1 flex items-center gap-1 text-sm">
          <span className="text-yellow-400">★★★★★</span>
          <span className="font-semibold text-gray-900">4.8</span>
          <span className="text-gray-500">24 отзыва</span>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-2xl font-extrabold text-gray-900">18.800 c</span>
          <span className="text-sm text-gray-400 line-through">22.500 c</span>
        </div>

        <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-green-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700">
          <i className="bx bx-cart text-[23px]" />
          Добавить в корзину
        </button>
      </div>
    </div>
  );
};

export default ProductCard;