// Model para compra

class Purchase {
  constructor(userId, items) {
    this.userId = userId;
    this.items = items; // Array de { productId, quantity, price }
    this.totalPrice = this.calculateTotal();
  }

  calculateTotal() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  static validate(purchase) {
    if (!purchase.userId || typeof purchase.userId !== 'string') {
      return { valid: false, error: 'ID do usuário é obrigatório' };
    }

    if (!Array.isArray(purchase.items) || purchase.items.length === 0) {
      return { valid: false, error: 'Compra deve conter pelo menos um item' };
    }

    for (let item of purchase.items) {
      if (!item.productId || !item.quantity || item.quantity <= 0 || !item.price || item.price <= 0) {
        return { valid: false, error: 'Itens da compra com dados inválidos' };
      }
    }

    return { valid: true };
  }

  getItemCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }
}

module.exports = Purchase;
