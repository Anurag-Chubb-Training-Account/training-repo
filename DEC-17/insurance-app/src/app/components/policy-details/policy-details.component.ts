import { Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, switchMap } from 'rxjs/operators';
import { PolicyService } from '../../services/policy.service';

@Component({
  selector: 'app-policy-details',
  standalone: true,
  imports: [RouterLink, AsyncPipe, CurrencyPipe],
  templateUrl: './policy-details.component.html',
  styleUrl: './policy-details.component.css'
})
export class PolicyDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly policyService = inject(PolicyService);

  /** Re-runs whenever the :id route parameter changes. */
  readonly policy$ = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    switchMap((id) => this.policyService.getPolicyById(id))
  );
}
