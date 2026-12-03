import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { Producto } from '../../core/models/producto.models';
import { Header } from './header';

const latte: Producto = {
  idProducto: 1,
  categoria: null,
  nombre: 'Café Latte',
  precio: 12,
  descripcion: '',
  stock: 5,
  imagen: 'cafe-latte.jpg',
};

describe('Header · carrito desplegable', () => {
  beforeEach(() => localStorage.clear());

  async function crear(conProducto = false) {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([]), provideHttpClient()],
    }).compileComponents();
    if (conProducto) {
      TestBed.inject(CartService).agregar(latte, 2);
    }
    const fixture = TestBed.createComponent(Header);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  const boton = (el: HTMLElement) => el.querySelector('.boton-carrito') as HTMLButtonElement;
  const panel = (el: HTMLElement) => el.querySelector('.panel-carrito');

  it('el carrito ya no es un enlace del menú: es solo un ícono al final de la barra', async () => {
    const { el } = await crear();
    const enlaces = Array.from(el.querySelectorAll('.navbar-nav a')).map((a) => a.textContent);

    expect(enlaces.join(' ')).not.toContain('Carrito');
    expect(boton(el)).not.toBeNull();
    expect(boton(el).textContent?.trim()).toBe('');
  });

  it('la Carta está en el menú y, si el Catálogo sigue ahí, va después', async () => {
    const { el } = await crear();
    const textos = Array.from(el.querySelectorAll('.navbar-nav .nav-link')).map((a) =>
      a.textContent?.trim(),
    );

    expect(textos).toContain('Carta');
    if (textos.includes('Catálogo')) {
      expect(textos.indexOf('Carta')).toBeLessThan(textos.indexOf('Catálogo'));
    }
  });

  it('empieza cerrado y, vacío, ofrece agregar productos', async () => {
    const { fixture, el } = await crear();
    expect(panel(el)).toBeNull();

    boton(el).click();
    await fixture.whenStable();

    expect(panel(el)?.textContent).toContain('Tu carrito está vacío');
  });

  it('muestra los productos, el contador y el total', async () => {
    const { fixture, el } = await crear(true);
    expect(el.querySelector('.contador')?.textContent).toContain('2');

    boton(el).click();
    await fixture.whenStable();

    expect(panel(el)?.textContent).toContain('Café Latte');
    expect(panel(el)?.textContent).toContain('S/ 24.00');
  });

  it('cambiar cantidad y quitar un producto no cierra el panel', async () => {
    const { fixture, el } = await crear(true);
    boton(el).click();
    await fixture.whenStable();

    (
      el.querySelector('[aria-label="Aumentar cantidad de Café Latte"]') as HTMLButtonElement
    ).click();
    await fixture.whenStable();
    expect(TestBed.inject(CartService).totalUnidades()).toBe(3);
    expect(panel(el)).not.toBeNull();

    (el.querySelector('.panel-quitar') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(TestBed.inject(CartService).items()).toHaveLength(0);
    expect(panel(el)).not.toBeNull();
  });

  it('se cierra con un clic fuera y con Escape', async () => {
    const { fixture, el } = await crear(true);
    boton(el).click();
    await fixture.whenStable();

    document.body.click();
    await fixture.whenStable();
    expect(panel(el)).toBeNull();

    boton(el).click();
    await fixture.whenStable();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(panel(el)).toBeNull();
  });
});