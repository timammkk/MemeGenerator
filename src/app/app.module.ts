import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MemeGeneratorComponent } from './components/meme-generator/meme-generator.component';
import {MatToolbarModule} from '@angular/material/toolbar';
import { MemeViewerComponent } from './components/meme-viewer/meme-viewer.component';
import { FormsModule } from '@angular/forms';
import {MatCardModule} from '@angular/material/card';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import { MemeListComponent } from './components/meme-list/meme-list.component';

@NgModule({
  declarations: [
    AppComponent,
    MemeGeneratorComponent,
    MemeViewerComponent,
    MemeListComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatToolbarModule,
    MatCardModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
  ],
  providers: [
    provideAnimationsAsync()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
