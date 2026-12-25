# asyncguard-demo

A tiny shop with one BullMQ queue, made to show [AsyncGuard](https://github.com/OMD-123/asyncguard).

| File | Role |
| --- | --- |
| `src/api.ts` | Producer: puts an `orders` job in the queue |
| `src/worker.ts` | Worker: takes the job and charges the order |

On `main` both sides use `amount`, so they match.

The pull request changes only the worker to read `amountInPaise`. The producer still sends `amount`.
TypeScript passes, because each file has its own type, but every job would fail.

To check it, open [AsyncGuard](https://asyncguard-drab.vercel.app), press **New check** and paste the
pull request link.
