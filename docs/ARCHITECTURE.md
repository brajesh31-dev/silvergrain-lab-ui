# Architecture

Independent form-associated custom elements own their canonical values, exposed through `value` and native form serialization. Shadow DOM encapsulates presentation. Relative asset URLs resolve through `import.meta.url`, and original WebP layers change with actual control state. The standalone demo and gallery import the same code. Local image operations do not contact an external service.

```mermaid
flowchart LR
    Input[Native control / pointer] --> State[Validated state]
    State --> Output[Accessible output]
    State --> Art[Original artwork layers]
    State --> Form[FormData]
```
