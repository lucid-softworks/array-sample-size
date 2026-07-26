# @lucid-softworks/array-sample-size

Select up to a requested number of unique array positions in random order.

```ts
import { sampleSize } from "@lucid-softworks/array-sample-size";

const cards = ["ace", "king", "queen", "jack"];
const seededRandom = () => 0.5;
sampleSize(cards, 2, seededRandom);
```
