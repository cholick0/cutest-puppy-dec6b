# Strategy — Draw the Cutest Puppy

Goal: one 1024×1024 PNG that reads as "cutest puppy" at thumbnail size
and still holds up at full size.

Approach:

- Draw programmatically with Pillow (flat vector style): deterministic,
  no external assets, and every element can be nudged precisely.
- Cuteness cues stacked deliberately: oversized glossy eyes with double
  highlights, a small nose, tongue out over a red polka-dot bandana,
  pink blush, floppy ears, and one paw raised in a wave with visible
  toe beans.
- Setting sells the mood: sunny meadow, soft hills, flowers, a red
  ball, and a butterfly by the ear for a story beat.
- Composition: puppy centered and large (head fills the upper half),
  high-contrast silhouette against sky and grass so it survives
  downscaling.
- Iterated on renders: v1 hid the raised paw behind the ear and buried
  the tongue under the bandana; v2 moved the paw clear of the ear,
  hung the tongue over the bandana, and separated the front paws.

Delivery: `main.ts` copies the bundled `entry.png` to the output
directory after a gate self-check (PNG signature, 1024×1024, ≤1 MiB).
