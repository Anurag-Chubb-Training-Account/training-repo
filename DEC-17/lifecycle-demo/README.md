- ngOnChanges() → Executes when an input property changes.
- ngDoCheck() → Executes whenever Angular checks the component, whether changes are detected or not.

1. Constructor
- Executes when Angular creates an instance of the component.
- Used for dependency injection and initializing class properties.
- Executes before the lifecycle hooks.
constructor() {
  console.log('1. Constructor');
}


Example: Initializing a service using dependency injection.
2. ngOnChanges()
- Executes whenever an input property changes.
- Receives a SimpleChanges object containing previous and current values.
- Executes before ngOnInit() during initial component creation if input properties are present.
ngOnChanges(changes: SimpleChanges) {
  console.log('2. ngOnChanges');
  console.log(changes);
}


Example: Detecting when the parent component changes the employee's salary.
3. ngOnInit()
- Executes only once after Angular initializes the component's input properties.
- Used for component initialization.
- Commonly used to fetch initial data from an API.
ngOnInit() {
  console.log('3. ngOnInit');
}


Example: Loading employee details when the component is initialized.
4. ngDoCheck()
- Executes whenever Angular performs change detection for the component.
- Used to implement custom change detection logic.
- Executes even if no actual change is detected.
ngDoCheck() {
  console.log('4. ngDoCheck');
}


Example: Manually checking whether a property inside an object has changed.
5. ngAfterContentInit()
- Executes only once after Angular initializes the projected content.
- Projected content means HTML passed from a parent component using <ng-content>.
ngAfterContentInit() {
  console.log('5. ngAfterContentInit');
}


Example: Accessing projected content after it has been initialized.
6. ngAfterContentChecked()
- Executes after Angular checks the projected content.
- Can execute multiple times during the component's lifetime.
ngAfterContentChecked() {
  console.log('6. ngAfterContentChecked');
}


Example: Performing checks after Angular checks the projected content.
7. ngAfterViewInit()
- Executes only once after Angular initializes the component's view and child component views.
- Used when we need to access view elements or child components after initialization.
ngAfterViewInit() {
  console.log('7. ngAfterViewInit');
}


Example: Accessing an HTML element using @ViewChild.
8. ngAfterViewChecked()
- Executes after Angular checks the component's view and child component views.
- Can execute multiple times during the component's lifetime.
ngAfterViewChecked() {
  console.log('8. ngAfterViewChecked');
}


Example: Performing checks after Angular updates or checks the component's view.
9. ngOnDestroy()
- Executes just before Angular destroys the component.
- Used for cleanup activities.
- Helps prevent memory leaks by unsubscribing from subscriptions and cleaning up resources.
ngOnDestroy() {
  console.log('9. ngOnDestroy');
}


Example: Unsubscribing from an Observable when leaving a component.
Summary – All lifecycle hooks
Hook	                When does it execute?
Constructor	            When component instance is created.
ngOnChanges	            When an input property changes.
ngOnInit	            After input properties are initialized.
ngDoCheck	            During every change detection cycle.
ngAfterContentInit	    After projected content is initialized.
ngAfterContentChecked	After projected content is checked.
ngAfterViewInit	        After component view is initialized.
ngAfterViewChecked	    After component view is checked.
ngOnDestroy	            Just before component destruction.


Execution order
1. Constructor
2. ngOnChanges (if inputs are present)
3. ngOnInit
4. ngDoCheck
5. ngAfterContentInit
6. ngAfterContentChecked
7. ngAfterViewInit
8. ngAfterViewChecked
9. ngOnDestroy (when component is destroyed)

Important points to remember for your training:
- ngOnInit(), ngAfterContentInit() and ngAfterViewInit() execute only once.
- ngOnChanges(), ngDoCheck(), ngAfterContentChecked() and ngAfterViewChecked() can execute multiple times.
- ngOnDestroy() executes only when the component is about to be destroyed.
- The constructor is not a lifecycle hook; it is a TypeScript class constructor.
Note: Angular also has newer lifecycle APIs such as afterNextRender() and afterEveryRender(), but the above are the traditional lifecycle hooks covered in your example.



why cant the data loading part be done inside constructor instead of doing it inside ngoninit
Technically, you can load data inside the constructor, but Angular recommends using ngOnInit() for this purpose.

There are a few reasons:

1. Constructor executes too early
The constructor executes when Angular creates the component instance.

At this point, Angular has not yet completed initializing the component's input properties.

Therefore, if your API call depends on input values, those values might not be ready.

2. ngOnInit executes after input initialization
Angular first initializes the component's input properties.

Then it executes ngOnInit().

Therefore, you can safely use initialized input values when loading data.

3. Separation of responsibilities
Constructor: Mainly used for dependency injection and basic property initialization.

ngOnInit(): Used for component initialization tasks, such as API calls and loading initial data.