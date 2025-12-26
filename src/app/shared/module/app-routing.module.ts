import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { DashboardComponent } from "../component/dashboard/dashboard.component";
import { UserComponent } from "../component/user-dashboard/user/user.component";
import { ProductDashboardComponent } from "../component/product-dashboard/product-dashboard.component";
import { UserDashboardComponent } from "../component/user-dashboard/user-dashboard.component";
import { FairsDashboardComponent } from "../component/fairs-dashboard/fairs-dashboard.component";
import { UserFormComponent } from "../component/user-dashboard/user-form/user-form.component";


const routes: Routes = [
    {
        path: 'home',
        component: DashboardComponent
    }, {
        path: '',
        redirectTo: 'home',
        pathMatch:'full'
    }
    , {
        path: 'users',
        component: UserDashboardComponent
    },
    {
        path: 'users/addUser',
        component: UserFormComponent
    }, {
        path: 'users/:userId',
        component: UserComponent
    }, {
        path: 'users/:userId/editUser',
        component: UserFormComponent
    },
    {
        path: 'products',
        component: ProductDashboardComponent
    },
    {
        path: 'fairs',
        component: FairsDashboardComponent
    }
]
@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule {

}








