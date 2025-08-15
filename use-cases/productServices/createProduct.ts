// createProduct.js
import Product from '../../entities/product.entity';

class CreateProduct {
  private productRepository: any;
  constructor(productRepository: any){
    this.productRepository = productRepository;
  }

  async create(data: Product): Promise<Product> {
    const product = new Product(data);
    if (!product.isValid()) throw new Error('Invalid product data');
    return await this.productRepository.create(data);
  }
}

export default CreateProduct;
