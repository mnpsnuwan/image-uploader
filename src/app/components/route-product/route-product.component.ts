import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ProductFormDialogComponent} from "../../dialogs/product-form-dialog/product-form-dialog.component";
import {MatDialog} from "@angular/material/dialog";

@Component({
  selector: 'app-route-product',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './route-product.component.html',
  styleUrl: './route-product.component.scss',
})
export class RouteProductComponent implements OnInit {

  constructor(
    // private data: DataService,
    public dialog: MatDialog,
    // private fireStoreDBService: FirestoreDbService,
  ) {}

  redirectToAdd(): void{
    const test = {"name": "User1","age" : 12,"city": "test","timestamp": "9/2/2024, 5:20:33 PM"}

    console.log('Add user dialog opened');

    const dialogRef = this.dialog.open(ProductFormDialogComponent, {
      width: '1000px',
      height: '800px',
      data: { editDialog: false },
    });

  }

  ngOnInit(): void {}

  // redirectToAdd(): void {
  //   // use this once you need to add multiple dummy users
  //   const test = {"name": "9thuser","age" : 12,"city": "test","timestamp": "9/2/2024, 5:20:33 PM"}
  //   this.fireStoreDBService.addPeople(test).subscribe(() => {
  //     console.log("User added successfully");
  //     this.getEmpDetailsFromFireStore();
  //   });
  //
  //   console.log('Add user dialog opened');
  //
  //   const dialogRef = this.dialog.open(UserFormDialogComponent, {
  //     width: '350px',
  //     height: '400px',
  //     data: { editDialog: false },
  //   });
  //
  //   dialogRef.afterClosed().subscribe((result) => {
  //     if (result?.clicked === 'submit') {
  //       console.log('Submit button clicked');
  //       console.log('Input form data', result.userData.value);
  //
  //       this.fireStoreDBService
  //         .addPeople(result.userData.value)
  //         .subscribe(() => {
  //           console.log('User added successfully');
  //           this.getEmpDetailsFromFireStore();
  //         });
  //     }
  //   });
  // }
}
