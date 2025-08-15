
import Product from '../../entities/product.entity';

class DeleteProduct {
    private productRepository: any;
    constructor(productRepository: any){
        this.productRepository = productRepository;
    }

    async delete(data: Product): Promise<Product>{
        return await this.productRepository.deleteOne(data);
    }
}

export default DeleteProduct;