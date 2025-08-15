import Product from '../../entities/product.entity';

class GetProduct {
    private productRepository: any;
    constructor(productRepository: any){
        this.productRepository = productRepository;
    }

    async get(data: Product): Promise<Product> {
        const product = new Product(data);
        if(!product.checkId()) throw new Error('ไม่มีพารามิเตอร์ id');
        return await this.productRepository.findOne({_id: data.id, user_id: data.user_id});
    }
}

export default GetProduct;