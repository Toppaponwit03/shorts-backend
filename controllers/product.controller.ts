import { Request, Response, NextFunction } from 'express';

class ProductController {
    private createProductUseCase: any;
    private getProductUseCase: any;
    private getManyProductUseCase: any;
    private updateProductUseCase: any;
    private deleteProductUseCase: any;

  constructor(
    createProductUseCase: any,
    getProductUseCase: any,
    getManyProductUseCase: any,
    updateProductUseCase: any,
    deleteProductUseCase: any,
  ){
    this.createProductUseCase = createProductUseCase;
    this.getProductUseCase = getProductUseCase;
    this.getManyProductUseCase = getManyProductUseCase;
    this.updateProductUseCase = updateProductUseCase;
    this.deleteProductUseCase = deleteProductUseCase;
  }

  getProduct = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    const { id } = req.body;
    const user_id: string = req.user.id;
    const data = { id, user_id }
      
    try {
      const product = await this.getProductUseCase.get(data);
      if (!product) return res.status(404).json({ message: "ไม่พบสินค้า" });
  
      res.status(201).json(
        {
          success: true,
          status: "success",
          message: "ดึงข้อมูลสินค้าสำเร็จ",
          product: product 
        }
      );
    } catch (err) {
        next(err);
  
    }
  };
  
  getManyProduct = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const user_id: string = req.user.id;
    const { page, limit } = req.query;
    if (!user_id) return res.status(403).json({status: "error", message: "Unauthorized" });
    // if (!page) return res.status(404).json({status: "error", message: "page is required !" });
    // if (!limit) return res.status(404).json({status: "error", message: "limit is required !" });

      const data = { 
          user_id,
          page, 
          limit 
      }
    
    try {
      const product = await this.getManyProductUseCase.get(data);
      if (!product) return res.status(404).json({ message: "ไม่พบสินค้า" });
  
      
      const limit = parseInt(req.query.limit as string || '10', 10);
      const count_product = product.total_product;
      const total_page = Math.ceil(count_product / limit);
      const products = product.product
      console.log("productsss", products);
      res.status(201).json(
        { 
          success: true,
          status: "success",
          message: 'success',
          product_count: count_product,
          product: products,
          total_page: total_page,

        }
      );
    } catch (err) {
      next(err);
    }
  };
  
  createproduct = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    const {   product_thumnail, 
              product_code, 
              product_sku, 
              product_color, 
              product_size, 
              product_cost,
              product_price,
              product_weight,
              product_width,
              product_length,
              product_height,
              product_category,
              product_quantity,
              product_memo
          } = req.body;
  
    if (!product_code)
      return res.status(400).json({ message: "จำเป็นต้องระบุ product_code !" });
    if (!product_sku)
      return res.status(400).json({ message: "จำเป็นต้องระบุ product_sku !" });
    if (!product_price)
      return res.status(400).json({ message: "จำเป็นต้องระบุ product_price !" });
    if (!product_quantity)
      return res.status(400).json({ message: "จำเป็นต้องระบุ product_quantity !" });
  
    const data = {
        product_thumnail,
        product_code,
        product_sku,
        product_color,
        product_size,
        product_cost,
        product_price,
        product_weight,
        product_width,
        product_length,
        product_height,
        product_category,
        product_quantity,
        product_memo,
        user_id: req.user.id,
      }
  
    try {
      const product = await this.createProductUseCase.create(data);
      res.status(201).json({
        success: true,
        status: "success",
        message: "Product has created",
        product: product 
      });
    } catch (err) {
      next(err);
    }
  };
  
  updateProduct = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
      const { 
              id,
              product_thumnail, 
              product_code, 
              product_sku, 
              product_color, 
              product_size, 
              product_cost,
              product_price,
              product_weight,
              product_width,
              product_length,
              product_height,
              product_category,
              product_quantity,
              product_memo
          } = req.body;
    const user_id: string = req.user.id;
    if (!id) return res.status(400).json({ message: "จำเป็นต้องระบุ id !" });
    if (!product_code)
      return res.status(400).json({ message: "จำเป็นต้องระบุ product_code !" });
    if (!product_sku)
      return res.status(400).json({ message: "จำเป็นต้องระบุ product_sku !" });
    if (!product_price)
      return res.status(400).json({ message: "จำเป็นต้องระบุ product_price !" });
    if (!product_quantity)
      return res.status(400).json({ message: "จำเป็นต้องระบุ product_quantity !" });
  
    const data = {
        id,
        product_thumnail, 
        product_code, 
        product_sku, 
        product_color, 
        product_size, 
        product_cost,
        product_price,
        product_weight,
        product_width,
        product_length,
        product_height,
        product_category,
        product_quantity,
        product_memo
    }
  
    try {
      const product = await this.updateProductUseCase.update(data);
      if (!product) return res.status(404).json({ message: "ไม่พบสินค้า" });
  
      res.status(201).json({ 
        success: true,
        message: "อัพเดทสินค้าสำเร็จ", 
        product: product });
    } catch (err) {
      next(err);
    }
  };
  
  deleteProduct = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    const { id } = req.body;
    const user_id: string = req.user.id;
    if (!id) return res.status(400).json({ message: "ไม่มีพารามิเดตอร์ id" });
  
    try {
      const product = await this.deleteProductUseCase.delete({
        _id: id,
        user_id: user_id,
      });
  
      if (!product) return res.status(404).json({ message: "ไม่พบสินค้า" });
  
      res.status(201).json({
        success: true,
        message: "ลบสินค้าสำเร็จ", 
        product: product });
    } catch (err) {
      next(err);
    }
  };

}

export default ProductController;

