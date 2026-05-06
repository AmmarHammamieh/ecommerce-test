import { Button } from "@/components/ui/button";
import { Cart } from "./Cart";
import {useProducts} from "@/store/useProducts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
const mainNavItems = ["A", "B", "C"];

export default function MainNav() {
  const { removeItem,increaseQty,decreaseQty, data } = useProducts();
  return (
    <div className="mr-4 hidden gap-2 md:flex">
      {mainNavItems.map((item, index) => (
        <Button key={index} variant="link">
          {item}
        </Button>
      ))}
      <Cart>
        <>
          <div className="px-8 ">
            <Table containerClasses="max-h-50">
              <TableHeader className="sticky top-0 bg-gray-300">
                <TableRow>
                  <TableHead>Product Details</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">
                      <div className="flex ">
                        <div className="w-20">
                          <img className="h-24" src={item.image} alt="" />
                        </div>
                        <div className="flex flex-col justify-between ml-4 flex-grow">
                          <span className="font-bold text-sm">
                            {item.title}
                          </span>
                          <span className="text-red-500 text-xs">
                            {item.category}
                          </span>
                          <span
                            onClick={() => removeItem(item.id)}
                            className="font-semibold hover:text-red-500 text-gray-500 text-xs"
                          >
                            Remove
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-center w-1/5">
                        <span onClick={() => decreaseQty(item.id)}>
                          <svg
                            className="fill-current text-gray-600 w-3"
                            viewBox="0 0 448 512"
                          >
                            <path d="M416 208H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h384c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z" />
                          </svg>
                        </span>
                        <span>{item.quantity}</span>

                        <span onClick={() => increaseQty(item.id)}>
                          <svg
                            className="fill-current text-gray-600 w-3"
                            viewBox="0 0 448 512"
                          >
                            <path d="M416 208H272V64c0-17.67-14.33-32-32-32h-32c-17.67 0-32 14.33-32 32v144H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h144v144c0 17.67 14.33 32 32 32h32c17.67 0 32-14.33 32-32V304h144c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z" />
                          </svg>
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-center w-1/5 font-semibold text-sm">
                        {item.price}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="text-center w-1/5 font-semibold text-sm">
                        {(item.price * item.quantity).toFixed(2)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </>
      </Cart>
    </div>
  );
}
