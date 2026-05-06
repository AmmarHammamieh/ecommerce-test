import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import cartLogo from "@/assets/icons/cart.png"
import { Link } from "react-router-dom";

export function Cart({ children }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Drawer direction={"bottom"}>
        <DrawerTrigger asChild>
          <Button variant="outline" className="capitalize border-0 p-0">
            <img src={cartLogo} className="h-5 w-5" />
          </Button>
        </DrawerTrigger>
        <DrawerContent className="data-[vaul-drawer-direction=bottom]:max-h-[60vh] data-[vaul-drawer-direction=top]:max-h-[50vh]">
          <DrawerHeader>
            <DrawerTitle>My Cart</DrawerTitle>
          </DrawerHeader>
          {children}
          <DrawerFooter>
            <DrawerClose asChild>
              <Link to={"/checkout"}>
                <Button className="w-full">Checkout</Button>
              </Link>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
