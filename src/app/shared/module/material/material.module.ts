import { NgModule } from '@angular/core';
import {MatSnackBarModule} from '@angular/material/snack-bar'
import {MatButtonModule} from '@angular/material/button'
import {MatIconModule} from '@angular/material/icon'
import {MatDividerModule} from '@angular/material/divider'
import {MatCardModule} from '@angular/material/card'
import {MatDialogModule} from '@angular/material/dialog'
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatRadioModule} from '@angular/material/radio';
import {MatSelectModule} from '@angular/material/select';

const matArr=[MatSnackBarModule,MatButtonModule,MatIconModule,MatDividerModule,MatCardModule,MatDialogModule,MatFormFieldModule,MatInputModule,MatRadioModule,MatSelectModule]
@NgModule({
  declarations: [],
  imports: [
    ...matArr
  ],
  exports:[...matArr]
})
export class MaterialModule { }
