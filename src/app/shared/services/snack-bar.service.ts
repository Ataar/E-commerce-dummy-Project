import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {
  
  private matSnack = inject(MatSnackBar)
  constructor() { }
   openSnackBar(msg:string)
   {
     this.matSnack.open(msg,'Close',{
       duration:2000,
       verticalPosition:'bottom',
       horizontalPosition:'center',
       panelClass: ['snackbar']
     })

   }


}
