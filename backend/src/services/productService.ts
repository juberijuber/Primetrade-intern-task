import { ProductRepository } from '../repositories/productRepository';
import { NotFoundError } from '../utils/errors';

export class ProductService {
  private productRepository = new ProductRepository();

  async getAllProducts(search?: string) {
    return this.productRepository.findAll(search);
  }

  async getProductById(id: string) {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new NotFoundError(`Product with ID ${id} not found`);
    }
    return product;
  }

  async createProduct(data: any) {
    return this.productRepository.create({
      name: data.name,
      description: data.description,
      price: parseFloat(data.price),
      quantity: parseInt(data.quantity, 10),
    });
  }

  async updateProduct(id: string, data: any) {
    // Ensure product exists
    await this.getProductById(id);

    const updateData: any = {};
    if (data.name !== undefined) updateData.name = data.name;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.price !== undefined) updateData.price = parseFloat(data.price);
    if (data.quantity !== undefined) updateData.quantity = parseInt(data.quantity, 10);

    return this.productRepository.update(id, updateData);
  }

  async deleteProduct(id: string) {
    // Ensure product exists
    await this.getProductById(id);
    return this.productRepository.delete(id);
  }
}
export { ProductService as productService };
