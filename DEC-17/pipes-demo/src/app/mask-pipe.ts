import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mask'
})
export class MaskPipe implements PipeTransform {

  transform(value: string, visibleDigits: number = 4): string {

    if (value.length <= visibleDigits) {
      return value;
    }

    let masked = '*'.repeat(value.length - visibleDigits);

    let visible = value.slice(-visibleDigits);

    return masked + visible;

  }

}

// Yes, value is a required parameter in your transform() method.
// transform(value: string, visibleDigits: number = 4): string
// - value: The input value that the pipe receives. It is required.
// - visibleDigits: The number of digits to keep visible. It is optional because it has a default value of 

// Remember: Angular passes the value before the | automatically as the first argument to transform().
// does it name has to be value or can be anything
// It can be anything. The parameter name value is not compulsory.

// For example, you can write:
// transform(input: string, visibleDigits: number = 4): string {
// Or:
// transform(data: string, visibleDigits: number = 4): string {
// All work the same way.

// Remember: Angular automatically passes the value before the | as the first argument to transform(). The parameter name is chosen by the developer.