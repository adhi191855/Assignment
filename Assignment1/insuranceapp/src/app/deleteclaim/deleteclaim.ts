import {Component,ChangeDetectorRef} from '@angular/core';
import { DataService } from '../data.service';
import { CommonModule } from '@angular/common';

@Component({

  selector:'app-deleteclaim',

  imports:[CommonModule],

  templateUrl:'./deleteclaim.html',

  styleUrl:'./deleteclaim.css'

})

export class Deleteclaim{

  message:string='';

  constructor(

    private dataService:DataService,

    private cdr:ChangeDetectorRef

  ){

  }

  deleteClaim(claimId:string){

    this.dataService

    .deleteClaim(Number(claimId))

    .subscribe(data => {

      this.message =

      "Claim Deleted Successfully";

      this.cdr.detectChanges();

    })

  }

}