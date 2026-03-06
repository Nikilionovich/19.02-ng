import { Component } from '@angular/core';
import { arrrayfood,food } from '../utils/mockData';

@Component({
  selector: 'app-calorizate',
  standalone: false,
  templateUrl: './calorizate.html',
  styleUrl: './calorizate.css',
})
export class Calorizate {
public previewfood:Array<food>=arrrayfood
}
