import { Route } from '@angular/router';
import { DashboardHome } from '../dashboard-home/dashboard-home';
import { Profile } from '../profile/profile';
import { Setting } from '../setting/setting';
import { Order } from '../order/order';
import { Dashboard } from './dashboard';
import { dashChildGuard } from '../../guards/dash-child-guard';
import { unsavedChangesGuard } from '../../guards/unsaved-changes-guard';

export const DASHBOARD_ROUTE: Route = {
  path: '',
  component: Dashboard,
  canActivateChild:[dashChildGuard],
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
      canDeactivate:[unsavedChangesGuard],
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
