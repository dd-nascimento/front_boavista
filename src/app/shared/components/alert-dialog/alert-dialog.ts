import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

interface AlertDialogData {
  title: string;
  message: string;
}

@Component({
  imports: [],
  selector: 'app-alert-dialog',
  styleUrl: './alert-dialog.css',
  templateUrl: './alert-dialog.html',
})
export class AlertDialog {
  
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: AlertDialogData,
    private dialogRef: MatDialogRef<AlertDialog>
  ) {}

  fecharModal(): void {
    this.dialogRef.close();
  }
}
