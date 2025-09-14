import { FormControl } from '@angular/forms';

export interface RequestForm {
  title: FormControl<string | null>;
  description: FormControl<string | null>;
  wearerId?: FormControl<string | null>;
  orderId?: FormControl<string | null>;
  deliveryId?: FormControl<string | null>;
}

export type FormType = 'order' | 'delivery' | 'wearer';
