import {Component,ChangeDetectorRef} from '@angular/core';
import { DataService } from '../data.service';
import { CommonModule } from '@angular/common';

@Component({

  selector:'app-updateclaim',

  imports:[CommonModule],

  templateUrl:'./updateclaim.html',

  styleUrl:'./updateclaim.css'

})

export class Updateclaim{

  claim:any;

  constructor(

    private dataService:DataService,

    private cdr:ChangeDetectorRef

  ){

  }

  updateClaim(

    id:string,

    policy:string,

    amount:string,

    status:string

  ){

    let claim = {

      policy_no:policy,

      claim_amount:amount,

      claim_status:status

    }

    this.dataService

    .updateClaim(Number(id),claim)

    .subscribe(data => {

      this.claim = data;

      this.cdr.detectChanges();

    })

  }

}