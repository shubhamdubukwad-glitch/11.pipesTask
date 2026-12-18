import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PipesIntroductionComponent } from './container/pipes-introduction/pipes-introduction.component';
import { summaetPipes } from './pipes/summary.pipe';

@NgModule({
  declarations: [
    AppComponent,
    PipesIntroductionComponent,
    summaetPipes
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
