import { Routes } from '@angular/router';

import { Addclaim } from './addclaim/addclaim';
import { Getallclaims } from './getallclaims/getallclaims';
import { Getclaim } from './getclaim/getclaim';
import { Updateclaim } from './updateclaim/updateclaim';
import { Deleteclaim } from './deleteclaim/deleteclaim';

export const routes: Routes = [
    {path:'', component:Getallclaims},
    {path:'getclaim', component:Getclaim},
    {path:'addclaim', component:Addclaim},
    {path:'updateclaim', component:Updateclaim},
    {path:'deleteclaim', component:Deleteclaim},
    {path:'**',redirectTo:''}

];