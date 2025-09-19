import { Component } from '@angular/core';
import { Navegacion } from '../navegacion/navegacion';
import { Aside } from '../aside/aside';
import { Footer } from '../footer/footer';

@Component({
  selector: 'main',
  imports: [Navegacion,Aside,Main,Footer],
  templateUrl: './main.html',
  styleUrl: './main.css'
})
export class Main {

}
