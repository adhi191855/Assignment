import {Component,ChangeDetectorRef} from '@angular/core';
import { DataService } from '../data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector:'app-getclaim',
  imports:[CommonModule],
  templateUrl:'./getclaim.html',
  styleUrl:'./getclaim.css'
})

export class Getclaim{
  claim:any;
  constructor(private dataService:DataService,private cdr:ChangeDetectorRef){}

  fetchClaim(claimId:string){
    this.dataService.getClaim(Number(claimId)).subscribe(data => {
      this.claim = data;
      this.cdr.detectChanges();

    })

  }

}