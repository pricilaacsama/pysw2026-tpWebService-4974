import { Routes } from '@angular/router';
import { Punto1Component } from './components/pages/punto1/punto1.component';
import { HomeComponent } from './components/public/home/home.component';
import { Punto2Component } from './components/pages/punto2/punto2.component';
import { Punto3Component } from './components/pages/punto3/punto3.component';
import { Punto5Component } from './components/pages/punto5/punto5.component';
import { Punto4Component } from './components/pages/punto4/punto4.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'punto1',
        component: Punto1Component
    },
    {
        path: 'punto2',
        component: Punto2Component
    },
    {
        path: 'punto3',
        component: Punto3Component
    },
    {
        path: 'punto4',
        component: Punto4Component
    },
    {
        path: 'punto5',
        component: Punto5Component
    },

];
