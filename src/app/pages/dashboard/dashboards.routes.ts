import { Route } from '@angular/router';
import { DashboardHome } from '../dashboard-home/dashboard-home';
import { Profile } from '../profile/profile';
import { Setting } from '../setting/setting';
import { Order } from '../order/order';
import { Dashboard } from './dashboard';

export const DASHBOARD_ROUTE: Route = {
  path: '',
  component: Dashboard,
  children: [
    {
      path: '',
      redirectTo: 'dashboard-home',
      pathMatch: 'full',
    },
    {
      path: 'dashboard-home',
      component: DashboardHome,
    },
    {
      path: 'profile',
      //   component: Profile,
      loadComponent: () => import('../profile/profile').then((c) => c.Profile),
    },
    {
      path: 'setting',
      component: Setting,
    },
    {
      path: 'order',
      component: Order,
    },
  ],
};
