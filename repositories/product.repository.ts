import ProductModel from '../models/product.model';
import ProdectEntitty from '../entities/product.entity';

interface Data {
    user_id: String,
    page: number,
    limit: number
};

class ProductRepository {
  async create(data: Object): Promise<Object> {
    return await ProductModel.create(data);
  }

  async findOne(data: ProdectEntitty): Promise<ProdectEntitty | any> {    
    return await ProductModel.findOne(data);
  }

  async findById(id: ProdectEntitty): Promise<ProdectEntitty | any> {
    return await ProductModel.findById(id);
  }

  async findAll(data: Data): Promise<Object> {
    return await ProductModel.find({user_id: data.user_id}).skip(data.page).limit(data.limit);
  }

  async update(id: String, data: ProdectEntitty): Promise<ProdectEntitty | any> {
    return await ProductModel.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string): Promise<ProdectEntitty | any> {
    return await ProductModel.findByIdAndDelete(id);
  }

  async deleteOne(data: ProdectEntitty): Promise<ProdectEntitty | any>{
    return await ProductModel.findOneAndDelete(data);
  }

  async countDocuments(data: Data): Promise<ProdectEntitty | any>{
      return await ProductModel.countDocuments({user_id: data.user_id});
  }
}

export {ProductRepository};
