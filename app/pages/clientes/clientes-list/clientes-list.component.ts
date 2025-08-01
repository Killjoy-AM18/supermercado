import { Component, OnInit } from '@angular/core';
import { ClientesService } from '../clientes.service';

@Component({
  selector: 'app-clientes-list',
  templateUrl: './clientes-list.component.html'
})
export class ClientesListComponent implements OnInit {
  clientes: any[] = [];

  constructor(private clientesService: ClientesService) {}

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes() {
    this.clientesService.getClientes().subscribe(data => {
      this.clientes = data;
    });
  }

  eliminar(id: number) {
    if (confirm('¿Deseas eliminar este cliente?')) {
      this.clientesService.eliminarCliente(id).subscribe(() => this.cargarClientes());
    }
  }
}