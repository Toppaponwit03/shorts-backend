import { Double } from "mongoose";

type ProductType = {
  user_id: string;
  id: string;
  name: string;
  price: Double;
}

class Product {
    user_id: string;
    id: string;
    name: string;
    price: Double;

  constructor({user_id, id, name, price }: ProductType) {
    this.user_id = user_id,
    this.id = id,
    this.name = name;
    this.price = price;
  }

  isValid(): boolean {
    return true;
  }

  checkId(): boolean {
    return this.id.trim().length > 0;
  }
}

export default Product;
