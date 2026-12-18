import { Routes } from '@angular/router';
import { Employees } from './employees/employees';
import { EmployeeList } from './employee-list/employee-list';
import { AddEmployee } from './add-employee/add-employee';
import { EmployeeReports } from './employee-reports/employee-reports';

export const routes: Routes = [

  {
    path: 'employees',
    component: Employees,

    children: [
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: EmployeeList },
      { path: 'add', component: AddEmployee },
      { path: 'reports', component: EmployeeReports },
      
    ]
  },

  { path: '', redirectTo: 'employees', pathMatch: 'full' }

];


// pathMatch: 'full' means Angular redirects only when the entire URL path matches the specified path.

// In your code:
// { path: '', redirectTo: 'list', pathMatch: 'full' }


// This means:
// - If the URL is exactly /employees/, Angular redirects to /employees/list.
// - If the URL is /employees/add, Angular does not redirect because the path is not empty.
// Why do we use it?
// Angular's default matching strategy is 'prefix', which means it matches the beginning of a URL.

// For an empty path (''), prefix matching can match every URL because every URL starts with an empty path.

// Therefore, we use pathMatch: 'full' to ensure that the redirect happens only when the entire path is empty.

// In short:
// - 'full' → Matches the entire URL path.
// - 'prefix' → Matches the beginning of the URL path (default).