// A page object for the Rainy Day Shop catalogue. Lesson 12 of the course explains the pattern.
// Tests say what a customer does; this class knows how the page is built.
export class ShopPage {
  constructor(page) {
    this.page = page;
    this.search = page.getByLabel('Search products');
    this.cartLink = page.getByRole('link', { name: /Cart/ });
  }

  async open() {
    await this.page.goto('/');
  }

  async find(text) {
    await this.search.fill(text);
  }

  async addToCart(productName) {
    // Match the exact heading: hasText 'Umbrella' would also match 'Kids umbrella'.
    const card = this.page.getByRole('listitem').filter({ has: this.page.getByRole('heading', { name: productName, exact: true }) });
    await card.getByRole('button', { name: 'Add to cart' }).click();
  }
}
