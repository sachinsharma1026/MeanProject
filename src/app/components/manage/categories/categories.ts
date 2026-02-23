import { AfterViewInit, Component, inject, ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Category } from '../../../services/category';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { A11yModule } from "@angular/cdk/a11y";
import { subscribe } from 'diagnostics_channel';


@Component({
  selector: 'app-categories',
  imports: [MatFormFieldModule, MatInputModule, MatTableModule, MatSortModule,
    MatPaginatorModule, MatButtonModule, RouterLink, A11yModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {

  displayedColumns: string[] = ['id', 'name', 'action'];
  dataSource!: MatTableDataSource<Category>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

 categoryService = inject(Category);
  constructor() {
        this.dataSource = new MatTableDataSource([] as any);
  }

  ngOnInit(){
      this.getServerData();
  }

  private getServerData() {
    this.categoryService.getCategories().subscribe((result) => {
      console.log(result);
      this.dataSource.data = result;
    });
  }

   ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
  delete(id:string){
    console.log(id);
    this.categoryService.deleteCategoryById(id).subscribe((result)=>{
      alert("record deleted");
      this.getServerData();
    })
  }

}
