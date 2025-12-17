import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { HelpPageComponent } from './pages/help-page/help-page.component';
import { MainPageComponent } from './pages/main-page/main-page.component';
import { SurveyComponent } from './pages/help-page/components/survey/survey.component';

export const routes: Routes = [
  {
    path:'',
    component: LayoutComponent,
    children:[
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      },
      {
        path: 'help',
        children:[
          {
            path:'',
            component: HelpPageComponent,
          },
          {
            path:'survey',
            component: SurveyComponent,
          }

        ]
      },
      {
        path: 'home',
        component: MainPageComponent
      }
    ]
  },
  {
    path:'**',
    redirectTo:'home'
  }
];
