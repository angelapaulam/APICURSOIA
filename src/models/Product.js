// Model para produto

class Product {
  constructor(name, description, price, stock) {
    this.name = name;
    this.description = description;
    this.price = price;
    this.stock = stock;
  }

  static validate(product) {
    if (!product.name || typeof product.name !== 'string' || product.name.trim() === '') {
      return { valid: false, error: 'Nome do produto é obrigatório' };
    }

    if (product.price === undefined || typeof product.price !== 'number' || product.price <= 0) {
      return { valid: false, error: 'Preço deve ser um número positivo' };
    }

    if (product.stock === undefined || typeof product.stock !== 'number' || product.stock < 0) {
      return { valid: false, error: 'Estoque não pode ser negativo' };
    }

    return { valid: true };
  }

  hasStock(quantity) {
    return this.stock >= quantity;
  }

  decreaseStock(quantity) {
    if (this.hasStock(quantity)) {
      this.stock -= quantity;
      return true;
    }
    return false;
  }
}

module.exports = Product;
