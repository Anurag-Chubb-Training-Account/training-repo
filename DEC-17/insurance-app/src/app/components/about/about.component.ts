import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PolicyService } from '../../services/policy.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  private readonly policyService = inject(PolicyService);
  readonly company$ = this.policyService.getCompanyInfo();
}
