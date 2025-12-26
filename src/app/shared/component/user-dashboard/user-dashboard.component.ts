import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { Iuser } from '../../models/user';
import { SnackbarService } from '../../services/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { UserFormComponent } from './user-form/user-form.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {
usersArr:Iuser[]=[]

  private _userServ=inject(UserService);
  private _snackBarServ=inject(SnackbarService);
  private _matDialog=inject(MatDialog);

  constructor() { }

  ngOnInit(): void {
    this.fetchUser()
  }

trackById(index:number,user:Iuser){
return user.id
}

  fetchUser(){
this._userServ.fetchAllUser()
.subscribe({
  next:res=>{
    this.usersArr=res.msg.data;
    // this._snackBarServ.openSnackbar(res.msg.msg)
  },
  error:err=>{
this._snackBarServ.openSnackbar(err)
  }
})
  }

openForm(){
  let matDialogConfig=new MatDialogConfig();
  matDialogConfig.width='550px';
  matDialogConfig.disableClose=true
this._matDialog.open(UserFormComponent,matDialogConfig)
}

}
