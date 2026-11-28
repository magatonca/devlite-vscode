// Specific selectors follow their language-neutral fallbacks.
export const textMate = [
  ['Comments', 'comment', 'comment punctuation.definition.comment'],
  ['Strings', 'string', 'string punctuation.definition.string'],
  ['Escapes and regular expressions', 'type', 'string.regexp constant.character.escape keyword.control.anchor.regexp'],
  ['Numbers', 'number', 'constant.numeric'],
  ['Constants', 'number', 'constant.language constant.other.variable.other constant.other.symbol variable.other.constant'],
  ['Variables', 'variable', 'variable variable.other.readwrite'],
  ['Parameters', 'variable', 'variable.parameter'],
  ['Functions and methods', 'fn', 'entity.name.function support.function variable.function meta.function-call.generic'],
  ['Types and classes', 'type', 'entity.name.type entity.name.class entity.name.struct entity.name.enum support.class support.type entity.other.inherited-class'],
  ['Interfaces', 'type', 'entity.name.interface entity.name.type.interface'],
  ['Namespaces and modules', 'type', 'entity.name.namespace entity.name.module support.module'],
  ['Keywords', 'keyword', 'keyword storage.type storage.modifier'],
  ['Operators', 'accent', 'keyword.operator punctuation.accessor'],
  ['Decorators and attributes', 'number', 'meta.decorator variable.annotation entity.name.function.decorator storage.type.annotation'],
  ['Tags', 'keyword', 'entity.name.tag punctuation.definition.tag'],
  ['Attributes', 'variable', 'entity.other.attribute-name'],
  ['CSS selectors', 'fn', 'entity.other.attribute-name.class.css entity.other.attribute-name.id.css entity.other.attribute-name.pseudo-class.css entity.other.attribute-name.pseudo-element.css'],
  ['CSS properties', 'type', 'support.type.property-name.css variable.css'],
  ['CSS values', 'number', 'constant.other.color support.constant.property-value.css'],
  ['Markdown headings', 'fn', 'markup.heading', 'bold'],
  ['Markdown emphasis', 'foreground', 'markup.italic', 'italic'],
  ['Markdown strong emphasis', 'foreground', 'markup.bold', 'bold'],
  ['Markdown links', 'link', 'markup.underline.link string.other.link', 'underline'],
  ['Markdown code', 'string', 'markup.inline.raw markup.fenced_code punctuation.definition.raw'],
  ['JSON keys', 'fn', 'support.type.property-name.json punctuation.support.type.property-name.json'],
  ['YAML keys and anchors', 'fn', 'entity.name.tag.yaml variable.other.anchor.yaml variable.other.alias.yaml'],
  ['SQL names and functions', 'type', 'entity.name.table.sql entity.name.column.sql support.function.aggregate.sql'],
  ['Shell commands and flags', 'fn', 'support.function.builtin.shell entity.name.command.shell support.function.powershell'],
  ['Dockerfile instructions', 'keyword', 'keyword.other.special-method.dockerfile keyword.other.dockerfile'],
  ['Invalid syntax', 'error', 'invalid invalid.illegal', 'underline']
];

export const semantic = {
  comment: 'comment', string: 'string', regexp: 'type', number: 'number',
  namespace: 'type', type: 'type', class: 'type', interface: 'type', enum: 'type',
  struct: 'type', typeParameter: 'type', decorator: 'number', event: 'fn',
  function: 'fn', method: 'fn', macro: 'fn', keyword: 'keyword', operator: 'accent',
  modifier: 'keyword', parameter: 'variable', variable: 'variable', property: 'variable',
  'variable.readonly': 'number', 'property.readonly': 'number', enumMember: 'number',
  label: 'fn', '*.deprecated': { strikethrough: true }
};
