import {Component, Inject} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {ProductService} from '../../services/product.service';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatButton} from "@angular/material/button";
import {NgIf} from "@angular/common";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink, FormsModule, MatButton, NgIf, ReactiveFormsModule],
  templateUrl: './product-details-dialog.component.html',
  styleUrl: './product-details-dialog.component.scss',
})
export class ProductDetailsDialogComponent {
  addProductForm: FormGroup;
  editProductForm: FormGroup;
  message = '';
  editDialog = false;
  productId = 0;
  product: any;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private productService: ProductService,
    private dialogRef: MatDialogRef<ProductDetailsDialogComponent>,
    @Inject(MAT_DIALOG_DATA)
    data: { message: string; editDialog: boolean; productId: number },
  ) {
    console.log(data);
    this.message = data ? data.message : '';
    this.editDialog = data.editDialog;
    this.productId = data.productId;

    this.addProductForm = this.fb.group({
      image: ['', Validators.required],
      title: ['', Validators.required],
      price: ['', Validators.required],
      description: ['', Validators.required],
      category: ['', Validators.required],
      rating: ['', Validators.required],
      timestamp: [new Date().toLocaleString()],
    });

    this.editProductForm = this.fb.group({
      image: [''],
      title: [''],
      price: [''],
      description: [''],
      category: [''],
      rating: [''],
      timestamp: [new Date().toLocaleString()],
    });

    this.getProductDataForEdit();
  }

  getProductDataForEdit() {
    console.log('id: ', this.productId);
    const productId = this.productId;
    this.productService.getProductById(productId).subscribe((data) => {
      console.log(data);
      this.product = data;
      console.log(data);
      this.editProductForm.patchValue(data);
      this.editProductForm.patchValue({
        timestamp: new Date().toLocaleString(),
      });
    });
  }

  ngOnInit(): void {
    const productId = this.productId;

    // Fetch the product details using the productId
    this.productService.getProductById(productId).subscribe((data) => {
      console.log(data);
      this.product = data;
    });
  }

  submit(form: FormGroup) {
    if (form.valid) {
      this.dialogRef.close({
        clicked: 'submit',
        userData: form,
      });
    }
  }

  cancel() {
    this.dialogRef.close({
      clicked: 'cancel',
    });
  }

}
