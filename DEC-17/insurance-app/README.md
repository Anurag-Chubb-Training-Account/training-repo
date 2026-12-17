# SafeHarbor Insurance (Angular)

Pure Angular 18 app (standalone components, no extra UI libraries).

## Run
```
npm install
npm start        # http://localhost:4200
```

## Routes
| URL                  | Component        |
|----------------------|------------------|
| /home                | Home             |
| /policies            | Policies         |
| /policy-details/:id  | Policy Details   |
| /about               | About            |
| (empty)              | Redirect to /home|
| (invalid)            | Page Not Found   |

## Data
All data is static and lives in `src/app/services/policy.service.ts`.
Components read it through the service (Observables), so replacing it with
an `HttpClient` call later needs no component changes.
