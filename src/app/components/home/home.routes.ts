// parent.routes.ts
import { Routes } from '@angular/router';
import { Home } from './home';
import { Tab1Page } from '../tab1/tab1.page';
import { Tab2Page } from '../tab2/tab2.page';
import { Tab3Page } from '../tab3/tab3.page';

export const HOME_ROUTES: Routes = [
    {
        path: '',
        component: Home,
        children: [
            { path: 'tab1', component: Tab1Page },
            // { path: '', redirectTo: 'tab1', pathMatch: 'full' },
            { path: 'tab2', component: Tab2Page },
            { path: 'tab3', component: Tab3Page },
        ],
    },
];
