// Temporary: cheerio 1.2.0 needs these helpers from domutils, but the patched 4.x releases moved them to domhandler.
// Remove this package and the cheerio overrides once a cheerio release depends on domutils 4.
export * from 'domutils-upstream';
export { hasChildren, isCDATA, isComment, isDocument, isTag, isText } from 'domhandler';
