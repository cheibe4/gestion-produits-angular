import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {

  products: Product[] = [];
  paginatedProducts: Product[] = [];

  searchTerm = '';
  sortField: 'name' | 'price' | null = null;

  sortOptions = [
    { label: 'Name', value: 'name' },
    { label: 'Price', value: 'price' }
  ];

  constructor(
    private productService: ProductService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAll().subscribe(data => {
      this.products = data;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    let filtered = this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );

    if (this.sortField === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (this.sortField === 'price') {
      filtered.sort((a, b) => a.price - b.price);
    }

    this.paginatedProducts = filtered;
  }

  confirmDelete(id: string): void {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this product?',
      accept: () => {
        this.productService.delete(id).subscribe(() => {
          this.loadProducts();
          this.messageService.add({
            severity: 'success',
            summary: 'Deleted',
            detail: 'Product deleted successfully'
          });
        });
      }
    });
  }
}
