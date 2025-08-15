const Product = require('../../entities/product.entity');

class GetManyProduct {
    private productRepository;
    constructor(productRepository: any){
        this.productRepository = productRepository;
    }

    async get(data: Object): Promise<Object>{
        const product =  await this.productRepository.findAll(data);
        const total_product = await this.productRepository.countDocuments(data);

        return { product, total_product };

    }
}

export default GetManyProduct;