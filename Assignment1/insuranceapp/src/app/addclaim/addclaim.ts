import {ChangeDetectorRef, Component } from '@angular/core';
import { DataService } from '../data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-addclaim',
  imports: [CommonModule],
  templateUrl: './addclaim.html',
  styleUrl: './addclaim.css'
})

export class Addclaim {

  claim:any=null;

  constructor(private dataService:DataService,private cdr: ChangeDetectorRef){}

  addClaim(policy_no:string, claim_amount:string, claim_status:string){

    this.claim = {
      policy_no:policy_no,
      claim_amount:claim_amount,
      claim_status:claim_status
    }

    this.dataService.addClaim(this.claim)
    .subscribe(data=>{
      this.claim=data;
      console.log(this.claim);
      this.cdr.detectChanges();
    })

  }

}