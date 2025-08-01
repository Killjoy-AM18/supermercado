import { Component, OnInit } from '@angular/core';
import { BodegaService } from 'src/app/core/services/bodega.service';

@Component({
  selector: 'app-bodega',
  templateUrl: './bodega.component.html',
})
export class BodegaComponent implements OnInit {
  bodegaList: any[] = [];
  formData = {
    Prod_id: '',
    Bodega_stock: '',
    Ubicacion: ''
  };
  editingId: number | null = null;

  constructor(private bodegaService: BodegaService) {}

  ngOnInit(): void {
    this.getAllBodega();
  }

  getAllBodega() {
    this.bodegaService.getAll().subscribe(data => {
      this.bodegaList = data;
    });
  }

  guardar() {
    if (this.editingId) {
      this.bodegaService.update(this.editingId, this.formData).subscribe(() => {
        this.getAllBodega();
        this.cancelar();
      });
    } else {
      this.bodegaService.create(this.formData).subscribe(() => {
        this.getAllBodega();
        this.formData = { Prod_id: '', Bodega_stock: '', Ubicacion: '' };
      });
    }
  }

  editar(item: any) {
    this.formData = { ...item };
    this.editingId = item.Bodega_id;
  }

  eliminar(id: number) {
    if (confirm('¿Deseas eliminar este registro?')) {
      this.bodegaService.delete(id).subscribe(() => {
        this.getAllBodega();
      });
    }
  }

  cancelar() {
    this.editingId = null;
    this.formData = { Prod_id: '', Bodega_stock: '', Ubicacion: '' };
  }
}