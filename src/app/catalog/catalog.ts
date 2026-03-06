import { Component,HostListener } from '@angular/core';
import { SSD } from '../utils/mockData';
@Component({
  selector: 'app-catalog',
  standalone: false,
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})

export class Catalog {
  protected count:number=0;
protected arrayssd:Array<SSD>=[];
protected newprice:number=0;
protected newname:string="";
protected newvolume:number=1;
protected newtysis:string="";
protected newtcon:string="";
protected newavatar:string="";
isFormOpen = false;

addnewssd(){
  let a:SSD={
    id:this.count,
price:this.newprice,
name:this.newname,
volume:this.newvolume,
tysis:this.newtysis,
tcon:this.newtcon,
avatar:this.newavatar
  }
  console.log(a)
  this.count++;
  this.arrayssd.unshift(a);
}
toggleForm(): void {
  this.isFormOpen = !this.isFormOpen;
}
closeForm(): void {
  this.isFormOpen = false;
}
@HostListener('document:click', ['$event'])
handleClickOutside(event: Event): void {
  const target = event.target as HTMLElement;
  if (this.isFormOpen && !target.closest('.add-ssd-container')) {
    this.closeForm();
  }
}
}
