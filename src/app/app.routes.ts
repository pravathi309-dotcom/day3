import { Routes } from '@angular/router';
import { About } from './Ui/about/about';
import { Service } from './Ui/service/service';
import { Contact } from './Ui/contact/contact';
import { Product } from './Ui/product/product';
import { Singleview } from './Ui/singleview/singleview';
import { Home } from './Ui/home/home';
import { Cloud } from './Ui/cloud/cloud';
import { Cyber } from './Ui/cyber/cyber';
import { Data } from './Ui/data/data';
import { DevOps } from './Ui/dev-ops/dev-ops';
import { GIS } from './Ui/gis/gis';


export const routes: Routes = [
    {path:'about',component:About},
    {path:'home',component:Home},
    {path:'service',component:Service},
    {path:'cloud',component:Cloud},
    {path:'cyber',component:Cyber},
    {path:'data',component:Data},
    {path:'dev-ops',component:DevOps},
    {path:'gis',component:GIS},
    {path:'contact',component:Contact},
    {path:'product',component:Product},
    {path:'singleview-list/:titleid',component:Singleview},
];

