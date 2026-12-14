Advantage	Explanation
Better Control	Form logic is managed in TypeScript.
Easy Testing	Form logic can be tested independently.
Powerful Validation	Supports built-in and custom validators.
Dynamic Controls	Fields can be added or removed dynamically.
Complex Forms	Supports nested FormGroups and multiple controls.
Predictable Data Handling	Supports observables like valueChanges.
Scalability	Easier to maintain large forms.


"formArrayName=""skills"""	Connects HTML section to the FormArray
skills.controls	Returns all FormControls inside the FormArray
skill	Represents the current FormControl
track skill	Helps Angular track each control
$index	Returns the current iteration index
"[formControlName]=""$index"""	Connects input to the corresponding FormControl
@empty	Displays content when the FormArray is empty



skills

This is a getter generally defined in the TS file:
get skills() {
  return this.employeeForm.get('skills') as FormArray;
}


It retrieves the skills FormArray from employeeForm.