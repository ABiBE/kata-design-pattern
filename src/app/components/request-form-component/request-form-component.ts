import { ChangeDetectionStrategy, Component, computed, inject, input, Signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormType, RequestForm } from '../../models/request-form';

@Component({
  selector: 'app-request-form-component',
  imports: [ReactiveFormsModule],
  templateUrl: './request-form-component.html',
  styleUrl: './request-form-component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestFormComponent {
  #fb = inject(FormBuilder);
  formType: Signal<FormType> = input('wearer');
  form = computed(() => this.createFormByType(this.formType()));

  private createFormByType(type: FormType): FormGroup<RequestForm> {
    switch (type) {
      case 'order':
        return this.createOrderForm();
      case 'delivery':
        return this.createDeliveryForm();
      case 'wearer':
        return this.createWearerForm();
    }
  }

  private createWearerForm(): FormGroup<RequestForm> {
    return this.#fb.group<RequestForm>({
      title: this.#fb.control('Wearer Form'),
      description: this.#fb.control('Formulaire Wearer'),
      wearerId: this.#fb.control('W-123'),
    });
  }

  private createOrderForm(): FormGroup<RequestForm> {
    return this.#fb.group<RequestForm>({
      title: this.#fb.control('Order Form'),
      description: this.#fb.control('Formulaire Order'),
      orderId: this.#fb.control('O-456'),
    });
  }

  private createDeliveryForm(): FormGroup<RequestForm> {
    return this.#fb.group<RequestForm>({
      title: this.#fb.control('Delivery Form'),
      description: this.#fb.control('Formulaire Delivery'),
      deliveryId: this.#fb.control('D-789'),
    });
  }
}
