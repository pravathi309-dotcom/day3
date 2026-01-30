import { Component } from '@angular/core';
import { Apiservice } from '../../apiservice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  //title="Cartoon"
 //cards=Array(6)
 text='cartoon'
 //cards=[
 // {name:'mickymouse',
 //   Image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtC-eLTD4NQCW81cjuQQdEG4mn4uW8Rhp_jg&s'
  //},
  //{name:'tom',
  //  Image:'https://pics.craiyon.com/2024-11-17/JrF05Z3zSVSYhqp3Ja3Hsw.webp'
 // }
 //]
 products:any[]=[];
 constructor(private apiservice:Apiservice){}
 ngOnInit(){
  this.apiservice.getProduct().subscribe((data:any)=>{
    this.products=data;
    console.log(data)
  })}

}
