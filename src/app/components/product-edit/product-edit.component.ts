import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html'
})
export class ProductEditComponent implements OnInit {

  productForm!: FormGroup;
  productId!: string;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {


    this.productForm = this.fb.group({
      name: ['', Validators.required],
      price: [0, Validators.required],
      quantity: [0, Validators.required],
      category: ['', Validators.required]
    });


    this.productId = String(this.route.snapshot.paramMap.get('id'));

  
    this.productService.getById(this.productId).subscribe(product => {
      this.productForm.patchValue(product);
    });

    console.log('Editing product ID:', this.productId);
  }

  submit(): void {
    if (this.productForm.valid) {
      this.productService
        .update(this.productId, this.productForm.value)
        .subscribe(() => {
          this.router.navigate(['/']);
        });
    }
  }
}
