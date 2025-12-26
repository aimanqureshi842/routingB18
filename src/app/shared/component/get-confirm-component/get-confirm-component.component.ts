import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirm-component',
  templateUrl: './get-confirm-component.component.html',
  styleUrls: ['./get-confirm-component.component.scss']
})
export class GetConfirmComponentComponent implements OnInit {
msg!:string
  constructor(
    private _matDialogRef:MatDialogRef<GetConfirmComponentComponent>,
    @Inject(MAT_DIALOG_DATA) msg:string
  ) {
    this.msg=msg
   }

  ngOnInit(): void {
  }
closeDialog(flag:boolean){
this._matDialogRef.close(flag)
}
}
