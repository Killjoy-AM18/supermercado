const routes: rutas = [
  { path: 'clientes', component: ClientesList },
  { path: 'clientes/nuevo', component: ClientesForm },
  { path: 'clientes/editar/:id', component: ClientesForm },
  { path: 'bodega', component: BodegaComponent }
  
];