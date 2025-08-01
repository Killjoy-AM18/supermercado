import { FormsModule } from '@angular/forms';
import { BodegaComponent } from './pages/bodega/bodega.component';

@NgModule({
  declarations: [BodegaComponent],
  imports: [BrowserModule, FormsModule, HttpClientModule],
})
export class AppModule {}