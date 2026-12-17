import { Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PolicyService } from '../../services/policy.service';

@Component({
  selector: 'app-policies',
  standalone: true,
  imports: [RouterLink, AsyncPipe, CurrencyPipe],
  templateUrl: './policies.component.html',
  styleUrl: './policies.component.css'
})
export class PoliciesComponent {
  private readonly policyService = inject(PolicyService);
  readonly policies$ = this.policyService.getPolicies();
}
