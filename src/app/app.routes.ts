import { Header } from './header/header';
import { Notfound } from './notfound/notfound';
import { Portfolio } from './portfolio/portfolio';
import { Contact } from './contact/contact';
import { About } from './about/about';
import { Home } from './home/home';
import { Routes } from '@angular/router';

export const routes: Routes = [
    // {path:'' , redirectTo:'home',pathMatch:'full'},
    {path:'home' , component:Home, title:'Home Page' ,children:[
        {path:'header',component:Header
        }
    ]},
    {path:'about' , component:About , title:'About Page',children:[
         {path:'header',component:Header}
    ]},
    {path:'contact' , component:Contact, title:'Contact Page', children:[
         {path:'header',component:Header}
    ]},
    {path:'portfolio' , component:Portfolio, title:'Portfolio Page',children:[
         {path:'header',component:Header}
    ]},
    {path:'**' , component:Notfound, title:'Not Found Page', children:[
         {path:'header',component:Header}
    ]},
    
];
