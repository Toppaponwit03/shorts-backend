import Product from '../../entities/product.entity';

class UpdateProduct {
    private productRepository: any;
    constructor(productRepository: any){
        this.productRepository = productRepository;
    }

    async update(data: Product): Promise<Product>{
        const updateProduct = this.productRepository.update(data.id, data);
        return updateProduct;
    }
}

export default UpdateProduct;