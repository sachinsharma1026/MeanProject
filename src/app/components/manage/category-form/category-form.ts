import { Navigation } from './../../../../../node_modules/lightningcss/node/ast.d';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Category } from '../../../services/category';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Router } from 'express';
import { Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-category-form',
  imports: [FormsModule,MatInputModule,MatButtonModule],
  templateUrl: './category-form.html',
  styleUrl: './category-form.css',
})
export class CategoryForm {
  name!:string;
  categoryService = inject(Category);
  route=inject(ActivatedRoute);
  // router=inject(Router);
  isEdit =false;
  id!:string;
  ngOnInit(){
    this.id = this.route.snapshot.params["id"];
    if(this.id){
      this.isEdit=true;
      this.categoryService.getCategoryById(this.id).subscribe((result:any)=>{
        console.log(result);
        this.name= result.name;
      })
    }
  };
  add() {
    console.log(this.name);
    this.categoryService.addCategory(this.name).subscribe((result:any)=>{
      alert("category Added");
      // this.router.Navigation("admin/categories");
      // this.router.navigateByUrl("admin/categories");
    })
 }
  update(){
    console.log(this.name)
    this.categoryService.updateCategory(this.id,this.name).subscribe((result:any)=>{
      alert("category updated");
  })
  }
}
