import { Component, inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iuser } from 'src/app/shared/models/user';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';
import { UserService } from 'src/app/shared/services/user.service';
import { GetConfirmComponentComponent } from '../../get-confirm-component/get-confirm-component.component';
import { UserFormComponent } from '../user-form/user-form.component';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit {
  userId!: string;
  user!: Iuser

  private _userServ = inject(UserService);
  private _snackbarServ = inject(SnackbarService);
  private _matdialog = inject(MatDialog)
  constructor(private _route: ActivatedRoute,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.getUser()
  }

  getUser() {
    this.userId = this._route.snapshot.params['userId']
    if (this.userId) {
      this._userServ.fetchUser(this.userId)
        .subscribe({
          next: res => {
            this.user = res.msg.data;
            this._snackbarServ.openSnackbar(res.msg.msg)
          },
          error: err => {
            this._snackbarServ.openSnackbar(err)
          }
        })
    }
  }

  removeUser() {
    let matdialogconfig = new MatDialogConfig();
    matdialogconfig.width = '550px';
    matdialogconfig.disableClose = true;
    matdialogconfig.data = 'Are you sure ,You want to remove this user'
    let matdialogRef = this._matdialog.open(GetConfirmComponentComponent, matdialogconfig);
    matdialogRef.afterClosed()
      .subscribe({
        next: res => {
          if (res) {
            this._userServ.removeUser(this.userId)
              .subscribe({
                next: res => {
                  this._router.navigate(['users'])
                  this._snackbarServ.openSnackbar(res.msg.msg);
                }, error: err => {
                  this._snackbarServ.openSnackbar(err)
                }
              })
          }
        }
      })
  }

  editUser(){
    let matdialogconfig = new MatDialogConfig();
    matdialogconfig.width = '550px';
    matdialogconfig.disableClose = true;
    matdialogconfig.data=this.user
    this._matdialog.open(UserFormComponent,matdialogconfig)
  }
}
