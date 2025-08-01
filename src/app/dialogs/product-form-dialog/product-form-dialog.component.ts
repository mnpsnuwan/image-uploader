import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatButton} from "@angular/material/button";
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {NgIf} from "@angular/common";
import {ProductService} from "../../services/product.service";

@Component({
  selector: 'app-product-form-dialog',
  standalone: true,
  imports: [
    FormsModule,
    MatButton,
    NgIf,
    ReactiveFormsModule
  ],
  templateUrl: './product-form-dialog.component.html',
  styleUrl: './product-form-dialog.component.scss'
})
export class ProductFormDialogComponent {
  addProductForm: FormGroup;
  editProductForm: FormGroup;
  message = '';
  editDialog = false;
  productId = 0;
  product: any;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private dialogRef: MatDialogRef<ProductFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA)
    data: { message: string; editDialog: boolean; productId: number },
  ) {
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
