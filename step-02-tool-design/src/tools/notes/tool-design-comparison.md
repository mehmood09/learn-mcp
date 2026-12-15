
# MCP Tool Design: Good vs Bad

## 1. Good Tool Design

This project uses four focused MCP tools:

- `list_notes`: Lists all saved notes.
- `get_note`: Retrieves one note using its ID.
- `create_note`: Creates a note with a title and content.
- `delete_note`: Deletes a specific note using its ID.

### Why this design is good

1. **Clear names:** Each tool name describes one specific action.
2. **Focused responsibilities:** Every tool performs one operation.
3. **Useful descriptions:** Descriptions guide AI clients about when to use each tool.
4. **Input validation:** Zod schemas validate inputs and reject invalid data.
5. **Structured output:** Tools return structuredContent alongside readable text.
6. **Safety annotations:** Read operations use readOnlyHint, while deletion uses destructiveHint.
7. **Recoverable errors:** Missing records and operation failures return useful error messages.

## 2. Bad Tool Design

The intentionally poorly designed tool is:

`manage_stuff`

It attempts to list, create, and delete notes through one generic tool.

### Problems

1. The name does not explain its purpose.
2. The description is vague.
3. Multiple unrelated actions are combined.
4. Input validation is missing.
5. Structured output is missing.
6. Destructive operation annotations are missing.
7. Error messages provide little guidance.

## 3. Comparison

| Design Area | Good Design | Bad Design |
|---|---|---|
| Tool names | Specific | Generic |
| Responsibilities | One action per tool | Multiple actions |
| Description | Clear instructions | Vague |
| Validation | Zod schemas | Missing |
| Output | Structured + text | Text only |
| Annotations | Operation-specific | Missing |
| Errors | Helpful | Generic |

## 4. Conclusion

Good MCP tool design improves tool discovery, AI tool selection, input reliability, and operational safety.

Separate tools with clear names, descriptions, schemas, structured outputs, and annotations are easier for AI clients to understand and use correctly.
