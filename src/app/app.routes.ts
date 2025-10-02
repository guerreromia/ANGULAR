import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { Products } from './page/products/products';
import { Contacts } from './page/contacts/contacts';
import { About } from './page/about/about';

export const routes: Routes = [
    // definimoos ruta raiz
    {path: "", component: Home},
    {path: "home",component: Home},
    {path: "about",component:About},
    {path: "contact", component: Contacts},
    {path: "products",component: Products},
];

