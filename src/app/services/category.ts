import { HttpClient } from '@angular/common/http';
import { Inject, inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Category {
  http = inject(HttpClient);

  constructor() {

  }
  getCategories() {
    return this.http.get<Category[]>("http://localhost:3000/category");
  }
  
  addCategory(name: string) {
    return this.http.post<Category>("http://localhost:3000/category", {
      name: name,
    });

  }
  getCategoryById(id: string) {
    return this.http.get("http://localhost:3000/category/" + id);
  }
  updateCategory(id: string, name: string) {
    return this.http.put("http://localhost:3000/category/" + id,
      {
        name: name,
      }
    )
  }
  deleteCategoryById(id: String) {
    return this.http.delete("http://localhost:3000/category/" + id);
  }

}
