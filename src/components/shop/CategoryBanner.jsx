import { useSelector }
from "react-redux";

import { Link }
from "react-router-dom";

export default function CategoryBanner() {

  const categoryImages = {
  Kadın:
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800",

  Erkek:
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800",

  Çocuk:
    "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=800",

  Aksesuar:
    "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800",

  "Tişört":
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",

  Ayakkabı:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",

  Ceket:
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800",

  Elbise:
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800"
};

  const categories = useSelector(

  state => state.product.categories

);

const topCategories = [

  ...categories

]

.sort(

  (a,b)=>

  b.rating - a.rating

)

.slice(0,5);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-8">

  {topCategories.map((category) => (
    <Link
      key={category.id}

      to={`/shop/${
      category.gender === "K"
      ? "kadin"
      : "erkek"
      }/${
        category.code
      }/${
        category.id
      }`}

      className="relative h-[180px] overflow-hidden rounded-md group"
    >
    <img
      src={
        categoryImages[category.title] ||
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
      }
      alt={category.title}
      className="w-full h-full object-cover transition group-hover:scale-105"
    />

      <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white font-semibold">
        <span className="text-sm tracking-wide">{category.title}</span>
        <span className="text-xs font-normal mt-1">Rating {category.rating}</span>
      </div>
    </Link>
  ))}

</div>
  );
}