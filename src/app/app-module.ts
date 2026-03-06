import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { FormsModule } from '@angular/forms';
import { Calc } from './calc/calc';
import { Easechat } from './easechat/easechat';
import { Hardchat } from './hardchat/hardchat';
import { Catalog } from './catalog/catalog';
import { Calorizate } from './calorizate/calorizate';

@NgModule({
  declarations: [
    App ,// ✅ Только App компонент
    Calc, Easechat, Hardchat, Catalog, Calorizate,
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }