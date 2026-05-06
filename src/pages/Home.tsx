import CardProduct from "@/components/ui/cardProduct";
import { getProducts } from "@/services/products.service";
import {useProducts} from "@/store/useProducts";
import { useQuery } from "@tanstack/react-query";

const Home = () => {
    const { data, isLoading } = useQuery({
      queryKey: ["products"],
      queryFn: getProducts,
    });
    const { addItem } = useProducts()
    if (isLoading) {
        return "Loading..."
    }
    console.log(data, "data");
    return (
      <div className="px-10 py-5">
        <h1 className="text-2xl">Products</h1>
        <div className="grid grid-cols-4 gap-4 pt-5">
          {data.map((item) => (
            <CardProduct
              key={item.id}
              title={item.title}
              describtion={item.description}
              price={item.price}
              category={item.category}
              image={item.image}
              item={item}
              func={addItem}
            />
          ))}
        </div>
      </div>
    );
}

export default Home