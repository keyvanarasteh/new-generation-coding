# Teaching and curriculum

Teach problem solving before syntax. Learners write a clear rule, draw the logic, predict a result, and then use their prediction to verify the implementation.

- Use a familiar scenario such as room booking, library checkout, or quiz scoring. Every micro-guide teaches one identifiable skill, explains why it matters, and gives a prediction, demonstration, small practice task, common mistake, and checkable result.
- Teach DevOps-style planned coding with LLMs and agents. Define inputs, outputs, constraints, and acceptance cases. Give the agent a small task, review the plan and diff, run the checks, then commit an explainable change. Use concrete examples to show how this addresses gaps in vibe coding.
- Put each stable lesson ID in the [curriculum](../src/content/curriculum.ts) once, in a category tree up to six levels deep. Update the [localized guides](../src/content/guides/) and [practice tasks](../src/content/practice.ts) together. Preserve lesson IDs when moving content.
- Keep the [booking contract](../examples/booking/cases.json) consistent across JavaScript, Python, and Go. Use language-specific syntax to implement the same expected behavior. See [[experience]] for how to make that behavior visible.
