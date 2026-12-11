Below is a Markdown-ready explanation that you can directly paste into your `.md` interview notes.

# **Angular: input() vs output() vs model()**

## **1. Difference between input(), output() and model()**

| Feature           | `input()`                 | `output()`                           | `model()`                                   |
| ----------------- | ------------------------- | ------------------------------------ | ------------------------------------------- |
| Purpose           | Receives data from parent | Sends events/data to parent          | Supports two-way data binding               |
| Direction         | Parent → Child            | Child → Parent                       | Parent ↔ Child                              |
| Binding type      | Property binding          | Event binding                        | Two-way binding                             |
| Parent syntax     | `[value]="data"`          | `(valueChange)="onChange($event)"`   | `[(value)]="data"`                          |
| Child declaration | `value = input()`         | `valueChange = output()`             | `value = model()`                           |
| Data modification | Read-only signal          | Emits events                         | Writable signal                             |
| Updating value    | Parent updates it         | Child emits an event                 | Child can update it                         |
| Return type       | `InputSignal<T>`          | `OutputEmitterRef<T>`                | `ModelSignal<T>`                            |
| Common use case   | Passing user details      | Notifying parent about button clicks | Custom input components, sliders, dropdowns |

## **2. input() – Parent to Child**

- Used when a parent component needs to pass data to a child component.
- The child component can read the value but cannot directly modify the input signal.
- It follows one-way data binding.

**Parent Component**

```
@Component({
  selector: 'app-parent',
  template: `
    <app-child [username]="userName" />
  `
})
export class ParentComponent {
  userName = 'Rahul';
}
```

**Child Component**

```
@Component({
  selector: 'app-child',
  template: `
    <h2>{{ username() }}</h2>
  `
})
export class ChildComponent {
  username = input<string>();
}
```

**Important interview points:**

- `input()` creates a read-only signal.
- Read the value using `username()`.
- The parent controls the input value.
- Use `input.required<string>()` when the input must be provided.
- If the parent changes the value, Angular updates the child input.

## **3. output() – Child to Parent**

- Used when a child component needs to communicate with its parent.
- The child emits an event.
- The parent listens to that event and executes its handler.

**Child Component**

```
@Component({
  selector: 'app-child',
  template: `
    <button (click)="sendMessage()">
      Send Message
    </button>
  `
})
export class ChildComponent {

  messageEvent = output<string>();

  sendMessage() {
    this.messageEvent.emit('Hello Parent');
  }
}
```

**Parent Component**

```
@Component({
  selector: 'app-parent',
  template: `
    <app-child
      (messageEvent)="receiveMessage($event)"
    />
  `
})
export class ParentComponent {

  receiveMessage(message: string) {
    console.log(message);
  }
}
```

**Important interview points:**

- `output()` creates an event emitter reference.
- Use `.emit()` to send data to the parent.
- Parent receives the emitted value through `$event`.
- Output events do not bubble up the DOM like native DOM events.
- Use it for button clicks, form submissions, delete actions, etc.

## **4. model() – Two-Way Data Binding**

- Used when both parent and child need to update the same value.
- It combines input and output behavior.
- The child can update the value, and that update is automatically communicated to the parent.

**Parent Component**

```
@Component({
  selector: 'app-parent',
  template: `
    <app-counter [(count)]="counter" />

    <p>Parent Count: {{ counter }}</p>
  `
})
export class ParentComponent {
  counter = 10;
}
```

**Child Component**

```
@Component({
  selector: 'app-counter',
  template: `
    <button (click)="increment()">
      Increment
    </button>

    <p>Child Count: {{ count() }}</p>
  `
})
export class CounterComponent {

  count = model<number>(0);

  increment() {
    this.count.update(value => value + 1);
  }
}
```

**Important interview points:**

- `model()` creates a writable signal.
- Use `count()` to read its value.
- Use `.set()` or `.update()` to modify it.
- Updating the model automatically notifies the parent.
- Angular automatically creates a corresponding change output.
- For `model()` named `count`, the corresponding output is `countChange`.

## **5. How model() works internally**

This is an important interview concept.

When we write:

```
<app-counter [(count)]="counter" />
```

Angular understands it conceptually as:

```
<app-counter
  [count]="counter"
  (countChange)="counter = $event"
/>
```

So:

1. Parent passes `counter` to the child.
2. Child receives the value through `model()`.
3. Child updates the value using `.set()` or `.update()`.
4. Angular emits `countChange`.
5. Parent receives the updated value.
6. Parent's `counter` gets updated.

**Remember:** You don't need to manually create a separate `output()` for the corresponding `model()` change event.

## **6. Important interview questions**

| Interview Question                                      | Short Answer                                                                                 |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Can we modify an `input()` value inside the child?      | No, input signals are read-only.                                                             |
| How does a child communicate with a parent?             | Using `output()` and `.emit()`.                                                              |
| What is `$event`?                                       | It contains the value emitted by the child.                                                  |
| Can `model()` replace input and output?                 | Yes, when two-way binding is required.                                                       |
| Does `input()` support signals?                         | Yes, it returns an InputSignal.                                                              |
| Does `model()` support `.set()` and `.update()`?        | Yes, it is a writable signal.                                                                |
| What is the difference between `input()` and `model()`? | `input()` is read-only, whereas `model()` is writable and supports two-way binding.          |
| Does `model()` automatically create an output?          | Yes, it creates a corresponding change output.                                               |
| Can we use `input()` and `output()` together?           | Yes, they are commonly used together when separate input and event communication are needed. |
| What is `input.required()`?                             | It declares an input that must be provided by the parent.                                    |
| Can we use `model()` for form controls?                 | Yes, for custom controls such as dropdowns, sliders and counters.                            |

## **7. Real-world use cases**

| Scenario                                | Which one? | Reason                                    |
| --------------------------------------- | ---------- | ----------------------------------------- |
| Passing user profile data to a child    | `input()`  | Child only needs to display data.         |
| Clicking Delete in a child component    | `output()` | Child notifies parent about the action.   |
| Custom counter component                | `model()`  | Both parent and child update the counter. |
| Passing product details to product card | `input()`  | One-way data flow.                        |
| Notifying parent about form submission  | `output()` | Child sends submission event.             |
| Custom dropdown selected value          | `model()`  | Parent and child share an editable value. |

## **8. Important points to remember**

1. `input()` = Parent to Child.
2. `output()` = Child to Parent.
3. `model()` = Parent to Child + Child to Parent.
4. `input()` is read-only; `model()` is writable.
5. `output()` uses `.emit()` to send events.
6. `input()` and `model()` are signal-based APIs.
7. `model()` automatically creates a corresponding `Change` output.
8. Two-way binding syntax in Angular is called **banana-in-a-box syntax**: `[(value)]`.
9. The older approach uses `@Input()` and `@Output()` decorators. The newer approach uses signal-based APIs.
10. Prefer `input()` and `output()` when you want clear one-way communication. Use `model()` when the child needs to update a value owned by the parent.

**Interview-ready answer:**

"If I only want to pass data from parent to child, I use input(). If I want the child to notify the parent about an event, I use output(). If I want two-way communication where both parent and child can update a value, I use model()."