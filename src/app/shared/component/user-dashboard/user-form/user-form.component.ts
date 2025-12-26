import { Component, Inject, inject, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Iuser } from 'src/app/shared/models/user';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';
import { UserService } from 'src/app/shared/services/user.service';
import { UuidService } from 'src/app/shared/services/uuid.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  @ViewChild('userForm') userForm!: NgForm;
  isInEditMode: boolean = false;
  editedId!: string
  private _userServ = inject(UserService);
  private _snackBarServ = inject(SnackbarService);
  private _router = inject(Router)
  constructor(private _uuid: UuidService,
    private _matdialogRef: MatDialogRef<UserFormComponent>,
    @Inject(MAT_DIALOG_DATA) userObj: Iuser
  ) {
    if (userObj) {
      this.isInEditMode = true;
      this.editedId = userObj.id;
      setTimeout(() => {
      this.userForm.form.patchValue(userObj)
      },0)
    }

  }

  ngOnInit(): void {
  }
  addUser() {
    if (this.userForm.valid) {
      let userObj = {
        ...this.userForm.value,
        id: this._uuid.Uuid()
      }
      this._userServ.createUser(userObj)
        .subscribe({
          next: res => {
            this.userForm.reset();
            this._snackBarServ.openSnackbar(res.msg.msg);
            this._matdialogRef.close()
            this._router.navigate(['users']);
          },
          error: err => {
            this._snackBarServ.openSnackbar(err)
          }
        })
    }
  }

  cancel() {
    this._matdialogRef.close()
  }

  updateUser(){
    if(this.userForm.valid){
      let updateUser={
        ...this.userForm.value,
        id:this.editedId
      }
      this._userServ.updateUser(updateUser)
      .subscribe({
        next:res=>{
          this.isInEditMode=false
          this.userForm.reset()
          this._matdialogRef.close()
          this._snackBarServ.openSnackbar(res.msg.msg)
          this._router.navigate(['users'])
        }
      })
    }
  }
}
