import { Component, OnInit } from '@angular/core';
import { ClientesService } from '../clientes.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-clientes-form',
  templateUrl: './clientes-form.component.html'
})
export class ClientesFormComponent implements OnInit {
  cliente = { clien_nom: '', clien_ape: '', clien_direc: '', clien_tel: '' };
  id: string | null = null;

  constructor(
    private clienteService: ClientesService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.clienteService.getCliente(+this.id).subscribe(data => this.cliente = data);
    }
  }

  guardar() {
    if (this.id) {
      this.clienteService.actualizarCliente(+this.id, this.cliente).subscribe(() => {
        this.router.navigate(['/clientes']);
      });
    } else {
      this.clienteService.crearCliente(this.cliente).subscribe(() => {
        this.router.navigate(['/clientes']);
      });
    }
  }
}