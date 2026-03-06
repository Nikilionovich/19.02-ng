import { Component } from '@angular/core';

@Component({
  selector: 'app-calc',
  standalone: false,
  templateUrl: './calc.html',
  styleUrls: ['./calc.css']
})
export class Calc {
  protected firstoperand: number = 0;
  protected operaration: string = "+";
  protected secondoperand: number = 0;
  protected result: number = 0;
  protected arghistory: string[] = [];

  addTohistory() {
    console.log(this.operaration, this.arghistory);
    
    switch (this.operaration) {
      case '+':
        this.result = this.firstoperand + this.secondoperand;
        break;
      case '-':
        this.result = this.firstoperand - this.secondoperand;
        break;
      case '/':
        this.result = this.firstoperand / this.secondoperand;
        break;
      case '*':
        this.result = this.firstoperand * this.secondoperand;
        break;
      case '^':
        this.result = this.firstoperand ** this.secondoperand;
        break;
      default:
        return;
    }
    this.arghistory.push(
      `${this.firstoperand} ${this.operaration} ${this.secondoperand} = ${this.result}`
    );
  }
}