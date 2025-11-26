import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NavbarComponent } from './core/components/navbar/navbar.component';
import { ListCabinetComponent } from './features/cabinet/list-cabinet/list-cabinet.component';
import { AddCabinetComponent } from './features/cabinet/add-cabinet/add-cabinet.component';
import { UpdateCabinetComponent } from './features/cabinet/update-cabinet/update-cabinet.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    ListCabinetComponent,
    AddCabinetComponent,
    UpdateCabinetComponent,
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
