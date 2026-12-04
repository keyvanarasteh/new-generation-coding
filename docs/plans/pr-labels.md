# Pull request labels

Use one activity and one priority label on each open pull request. Keep existing category labels such as `bug`, `enhancement`, and `documentation` when relevant. See the [PR template](../../.github/PULL_REQUEST_TEMPLATE.md) and [LAT tooling node](../../lat.md/tooling.md).

| Activity | Use |
| --- | --- |
| `ACTIVE` | In rotation, being worked, or ready to resume soon |
| `ON-HOLD` | Parked while implementation or a decision waits |

| Priority | Use |
| --- | --- |
| `CRITICAL` | Must land before other open work in the same area |
| `PRIORITY-LEVEL-HIGH` | Schedule ahead of normal and low priority work |
| `MID` | Normal priority and the default |
| `LOW` | Deferred behind higher priority work |

Open work in rotation as `ACTIVE`. Use `ON-HOLD` for a plan-only draft awaiting implementation. Replace the previous label when activity or priority changes. If migrating older names, use `CRITICAL` in place of `critical` and `PRIORITY-LEVEL-HIGH` in place of `important`.

Contributors without label permissions can leave labeling to a maintainer. Use the [contribution guide](../../CONTRIBUTING.md) to prepare the pull request.
