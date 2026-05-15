import { Component, OnInit } from '@angular/core';
import { DataService } from '../data.service';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-getallclaims',
  imports: [CommonModule],
  templateUrl: './getallclaims.html',
  styleUrl: './getallclaims.css'
})

export class Getallclaims implements OnInit {

  claims:any[]=[];

  constructor(private dataService:DataService, private cdr: ChangeDetectorRef){}

  ngOnInit(): void {

    this.dataService.getClaims().subscribe(data=>{
      this.claims=data;
      this.cdr.detectChanges();
    })

  }

}