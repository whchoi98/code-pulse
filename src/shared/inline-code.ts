const MODIFIERS = /(?<![\w+])(?:(?:Ctrl|Control|Cmd|Command|Alt|Option|Opt|Shift|Meta|Super|Win)\+)+$/iu;

/**
 * Returns the keyboard shortcut, such as Ctrl+`, whose backtick key is at index.
 * Call it only outside an open code span: inside one, the same backtick closes the code.
 * A backtick that starts a key label, as in Ctrl+`K`, is still a code delimiter.
 */
export function backtickShortcut(text: string, index: number): string | undefined {
  if (!/^`(?![\w`-])(?!\S`)/u.test(text.slice(index, index + 3))) return undefined;
  const modifiers = text.slice(Math.max(0, index - 60), index).match(MODIFIERS);
  return modifiers ? `${modifiers[0]}\`` : undefined;
}
