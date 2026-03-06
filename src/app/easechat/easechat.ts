import { Component } from '@angular/core';

@Component({
  selector: 'app-easechat',
  standalone: false,
  templateUrl: './easechat.html',
  styleUrl: './easechat.css',
})
export class Easechat {
  protected arranswer: Array<string> = [
    'Ученик на уроке узнал, что воздух на 78% состоит из азота, а азот нужен растениям для роста. Он решил: «Если азота в воздухе так много, значит, растения могут питаться прямо из воздуха и удобрения им не',
    'Вот три упрощённых задания по теме «Азот», составленных по шаблону компетентностно-ориентированных задач. Они подходят для 9–11 классов и не требуют сложных расчётов.',
    'Разрушение вызвано образованием азотной кислоты внутри сосуда.',
    'имически устойчиво к действию азотной кислоты, даже концентрированной. Полимеры же',
    'Хотя сам жидкий азот инертен, проблема возникла из-за конденсации кислорода из воздуха. Жидкий кислород',
  ];
  protected answer:string="";
  protected firstmass:boolean=false;
  protected mymess:string="";
  protected inchat:string="";
   protected getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
protected roundTo(num: number, decimals: number = 0): number {
  const multiplier = Math.pow(10, decimals);
  return Math.round(num * multiplier) / multiplier;
}
answerbot(){
 if(this.mymess==""){
  return
  }
this.answer=this.arranswer[this.roundTo(this.getRandomInt(0,4))];
this.inchat=this.mymess;
this.firstmass=true;
}
}
