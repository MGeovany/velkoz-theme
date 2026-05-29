const p = require('./palette');

/**
 * Syntax token colors.
 * Responsibility: language grammar scopes only.
 * Does NOT touch workbench/UI colors.
 */
function buildTokenColors() {
  return [
    // ── Comments ──────────────────────────────────────────────────────────────
    {
      name: 'Comments',
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: p.fg2, fontStyle: 'italic' },
    },

    // ── Keywords ─────────────────────────────────────────────────────────────
    {
      name: 'Control keywords',
      scope: [
        'keyword.control',
        'keyword.control.import',
        'keyword.control.export',
        'keyword.control.from',
        'keyword.control.as',
        'keyword.operator.new',
        'storage.type',
        'storage.modifier',
        'keyword.other.using',
      ],
      settings: { foreground: p.coral },
    },

    // ── Operators ────────────────────────────────────────────────────────────
    {
      name: 'Operators',
      scope: ['keyword.operator', 'punctuation.operator'],
      settings: { foreground: p.fg0 },
    },

    // ── Strings ──────────────────────────────────────────────────────────────
    {
      name: 'String quotes (white)',
      scope: ['punctuation.definition.string'],
      settings: { foreground: p.fg0 },
    },
    {
      name: 'String content',
      scope: ['string', 'string.quoted', 'string.template'],
      settings: { foreground: p.sage },
    },
    {
      name: 'String escape / template expression',
      scope: ['constant.character.escape', 'punctuation.definition.template-expression'],
      settings: { foreground: p.moss },
    },

    // ── Numbers ──────────────────────────────────────────────────────────────
    {
      name: 'Numbers',
      scope: ['constant.numeric', 'constant.language.numeric'],
      settings: { foreground: p.amber },
    },

    // ── Language constants (true, false, null, undefined) ────────────────────
    {
      name: 'Language constants',
      scope: [
        'constant.language.boolean',
        'constant.language.null',
        'constant.language.undefined',
        'constant.language',
      ],
      settings: { foreground: p.violet },
    },

    // ── Types / Classes ──────────────────────────────────────────────────────
    {
      name: 'Type names and classes',
      scope: [
        'entity.name.type',
        'entity.name.class',
        'support.class',
        'entity.other.inherited-class',
        'support.type',
      ],
      settings: { foreground: p.teal },
    },

    // ── Functions ────────────────────────────────────────────────────────────
    {
      name: 'Function / method definitions',
      scope: ['entity.name.function', 'support.function', 'meta.function entity.name.function'],
      settings: { foreground: p.gold },
    },
    {
      name: 'Function parameters',
      scope: ['variable.parameter'],
      settings: { foreground: p.fg1, fontStyle: 'italic' },
    },

    // ── Variables ────────────────────────────────────────────────────────────
    {
      name: 'Variables',
      scope: ['variable', 'variable.other', 'variable.other.readwrite'],
      settings: { foreground: p.fg0 },
    },
    {
      name: 'Object properties',
      scope: ['variable.other.property', 'support.variable.property'],
      settings: { foreground: p.fg1 },
    },
    {
      name: 'this / self',
      scope: ['variable.language.this', 'variable.language.self'],
      settings: { foreground: p.violet, fontStyle: 'italic' },
    },

    // ── Decorators ───────────────────────────────────────────────────────────
    {
      name: 'Decorators',
      scope: ['meta.decorator', 'punctuation.decorator', 'entity.name.function.decorator'],
      settings: { foreground: p.moss, fontStyle: 'italic' },
    },

    // ── HTML / JSX Tags ──────────────────────────────────────────────────────
    {
      name: 'HTML / JSX tag names',
      scope: ['entity.name.tag'],
      settings: { foreground: p.coral },
    },
    {
      name: 'HTML / JSX attribute names',
      scope: ['entity.other.attribute-name', 'meta.attribute entity.other.attribute-name.html'],
      settings: { foreground: p.gold },
    },
    {
      name: 'HTML id attributes',
      scope: ['entity.other.attribute-name.id'],
      settings: { foreground: p.amber },
    },
    {
      name: 'HTML class attributes',
      scope: ['entity.other.attribute-name.class'],
      settings: { foreground: p.moss },
    },

    // ── CSS ───────────────────────────────────────────────────────────────────
    {
      name: 'CSS property names',
      scope: ['support.type.property-name.css'],
      settings: { foreground: p.teal },
    },
    {
      name: 'CSS property values',
      scope: ['support.constant.property-value.css'],
      settings: { foreground: p.sage },
    },
    {
      name: 'CSS units',
      scope: ['keyword.other.unit.css'],
      settings: { foreground: p.amber },
    },

    // ── JSON keys ────────────────────────────────────────────────────────────
    {
      name: 'JSON keys',
      scope: ['support.type.property-name.json'],
      settings: { foreground: p.teal },
    },

    // ── Markdown ─────────────────────────────────────────────────────────────
    {
      name: 'Markdown headings',
      scope: ['markup.heading', 'entity.name.section.markdown', 'punctuation.definition.heading.markdown'],
      settings: { foreground: p.coral, fontStyle: 'bold' },
    },
    {
      name: 'Markdown bold',
      scope: ['markup.bold'],
      settings: { foreground: p.gold, fontStyle: 'bold' },
    },
    {
      name: 'Markdown italic',
      scope: ['markup.italic'],
      settings: { foreground: p.sage, fontStyle: 'italic' },
    },
    {
      name: 'Markdown code',
      scope: ['markup.inline.raw', 'markup.fenced_code'],
      settings: { foreground: p.sage },
    },
    {
      name: 'Markdown links',
      scope: ['markup.underline.link'],
      settings: { foreground: p.teal },
    },

    // ── Invalid ───────────────────────────────────────────────────────────────
    {
      name: 'Invalid / deprecated',
      scope: ['invalid', 'invalid.deprecated'],
      settings: { foreground: p.red, fontStyle: 'strikethrough' },
    },

    // ── Punctuation — all brackets, braces, semicolons should be white ────────
    {
      name: 'Brackets / punctuation',
      scope: [
        'punctuation.definition.parameters',
        'punctuation.definition.block',
        'punctuation.section.block',
        'punctuation.brackets',
        'punctuation.terminator',
        'punctuation.separator',
        'meta.brace',
        'meta.brace.round',
        'meta.brace.square',
        'meta.brace.curly',
      ],
      settings: { foreground: p.fg0 },
    },
  ];
}

module.exports = buildTokenColors;
