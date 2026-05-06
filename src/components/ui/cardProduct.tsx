"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardDescription,
  CardTitle,
  CardFooter,
  CardContent,
} from "@/components/ui/card";

const CardProduct = ({ title, image, price, describtion, category, item, func }) => {
  return (
    <div className="flex flex-col relative max-w-md rounded-xl bg-gradient-to-r from-neutral-600 to-violet-300 pt-0 shadow-lg">
      <div className="flex h-60 items-center justify-center">
        <img src={image} alt="Shoes" className="w-auto h-full" />
      </div>
      <Card className="border-none grow">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription className="flex items-center gap-2">
            <Badge variant="outline" className="rounded-sm">
              {category}
            </Badge>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="line-clamp-2">{describtion}</p>
        </CardContent>
        <CardFooter className="mt-auto justify-between gap-3 max-sm:flex-col max-sm:items-stretch">
          <div className="flex flex-col">
            <span className="text-sm font-medium uppercase">Price</span>
            <span className="text-xl font-semibold">{price}</span>
          </div>
          <Button size="lg" onClick={()=>func(item)}>
            Add to cart
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default CardProduct;
