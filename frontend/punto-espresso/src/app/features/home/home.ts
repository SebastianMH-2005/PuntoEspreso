import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Carousel, Diapositiva } from '../../shared/carousel/carousel';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Carousel],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly favoritos = [
    {
      nombre: 'Café Latte',
      detalle: 'Espresso suave con abundante leche vaporizada',
      imagen: '/img/cafe-latte.jpg',
    },
    {
      nombre: 'Cappuccino',
      detalle: 'Espresso y espuma cremosa en partes iguales',
      imagen: '/img/cappuccino.jpg',
    },
    {
      nombre: 'Frappé Mocha',
      detalle: 'Chocolate premium, hielo y crema batida',
      imagen: '/img/frappe-mocha.jpg',
    },
    {
      nombre: 'Cold Brew',
      detalle: 'Extracción en frío durante 12 horas',
      imagen: '/img/cold-brew.jpg',
    },
  ];

  protected readonly pasos = [
    {
      icono: 'bi-journal-text',
      titulo: 'Elige en la carta',
      texto: 'Mira nuestras bebidas y el café en grano con sus precios.',
    },
    {
      icono: 'bi-cart3',
      titulo: 'Arma tu carrito',
      texto: 'Agrega tus productos y paga con tarjeta o Yape.',
    },
    {
      icono: 'bi-bag-check',
      titulo: 'Recoge en tu local',
      texto: 'Pasa por la sede que prefieras y retira tu pedido.',
    },
  ];

  protected readonly sedes = [
    { nombre: 'Cafetería La Marina', zona: 'San Miguel' },
    { nombre: 'Cafetería San Isidro', zona: 'San Isidro' },
    { nombre: 'Tostaduría (Planta)', zona: 'Lima' },
  ];
  protected readonly diapositivas: Diapositiva[] = [
    { imagen: '/img/banner-suspiro.jpg', alt: 'Lanzamiento del café Suspiro', enlace: '/catalogo' },
    { imagen: '/img/especialidad-geisha.jpg', alt: 'Café de variedad Geisha', enlace: '/catalogo' },
    {
      imagen: '/img/especialidad-variedad.jpg',
      alt: 'Café de variedad premium',
      enlace: '/catalogo',
    },
  ];
}