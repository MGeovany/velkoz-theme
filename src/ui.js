const p = require('./palette');

/**
 * Editor UI chrome colors.
 * Responsibility: workbench surfaces, panels, tabs, status bar, terminal.
 * Does NOT touch syntax token colors.
 */
function buildUIColors() {
  return {
    // ── Editor core ─────────────────────────────────────────────────────────
    'editor.background':                        p.bg0,
    'editor.foreground':                        p.fg0,
    'editor.lineHighlightBackground':           p.bg3,
    'editor.selectionBackground':               p.bg4,
    'editor.inactiveSelectionBackground':       p.bg5,
    'editor.selectionHighlightBackground':      `${p.bg4}99`,
    'editor.findMatchBackground':               `${p.gold}55`,
    'editor.findMatchHighlightBackground':      `${p.gold}33`,
    'editor.wordHighlightBackground':           `${p.bg4}88`,
    'editor.wordHighlightStrongBackground':     `${p.bg4}CC`,
    'editorCursor.foreground':                  p.cursor,
    'editorLineNumber.foreground':              p.fg3,
    'editorLineNumber.activeForeground':        p.fg4,
    'editorIndentGuide.background1':            p.border,
    'editorIndentGuide.activeBackground1':      `${p.fg2}AA`,
    'editorWhitespace.foreground':              `${p.fg3}88`,
    'editorBracketMatch.background':            `${p.teal}33`,
    'editorBracketMatch.border':                `${p.teal}AA`,
    'editorGutter.background':                  p.bg0,
    'editorOverviewRuler.border':               p.bg0,
    'editorError.foreground':                   p.red,
    'editorWarning.foreground':                 p.yellow,
    'editorInfo.foreground':                    p.teal,

    // ── Sidebar ──────────────────────────────────────────────────────────────
    'sideBar.background':                       p.bg1,
    'sideBar.foreground':                       p.fg1,
    'sideBar.border':                           p.border,
    'sideBarTitle.foreground':                  p.fg4,
    'sideBarSectionHeader.background':          p.bg1,
    'sideBarSectionHeader.foreground':          p.fg4,

    // ── Activity bar ─────────────────────────────────────────────────────────
    'activityBar.background':                   p.bg2,
    'activityBar.foreground':                   p.fg1,
    'activityBar.inactiveForeground':           p.fg3,
    'activityBar.border':                       p.border,
    'activityBarBadge.background':              p.green,
    'activityBarBadge.foreground':              p.bg0,

    // ── Status bar ───────────────────────────────────────────────────────────
    'statusBar.background':                     p.bg2,
    'statusBar.foreground':                     p.fg1,
    'statusBar.border':                         p.border,
    'statusBar.debuggingBackground':            '#3D2B1F',
    'statusBar.debuggingForeground':            p.gold,
    'statusBar.noFolderBackground':             p.bg1,
    'statusBarItem.hoverBackground':            `${p.fg3}44`,
    'statusBarItem.remoteBackground':           p.bg4,
    'statusBarItem.remoteForeground':           p.sage,

    // ── Title bar ────────────────────────────────────────────────────────────
    'titleBar.activeBackground':                p.bg2,
    'titleBar.activeForeground':                p.fg1,
    'titleBar.inactiveBackground':              p.bg2,
    'titleBar.inactiveForeground':              p.fg3,
    'titleBar.border':                          p.border,

    // ── Tabs ─────────────────────────────────────────────────────────────────
    'tab.activeBackground':                     p.bg0,
    'tab.activeForeground':                     p.fg0,
    'tab.inactiveBackground':                   p.bg1,
    'tab.inactiveForeground':                   p.fg2,
    'tab.hoverBackground':                      p.bg3,
    'tab.activeBorderTop':                      p.sage,
    'tab.border':                               p.border,
    'editorGroupHeader.tabsBackground':         p.bg1,

    // ── Panel / terminal ──────────────────────────────────────────────────────
    'panel.background':                         p.bg1,
    'panel.border':                             p.border,
    'panelTitle.activeForeground':              p.sage,
    'panelTitle.inactiveForeground':            p.fg2,
    'panelTitle.activeBorder':                  p.sage,
    'terminal.background':                      p.bg1,
    'terminal.foreground':                      p.fg0,
    'terminal.ansiBlack':                       p.bg0,
    'terminal.ansiRed':                         p.red,
    'terminal.ansiGreen':                       p.sage,
    'terminal.ansiYellow':                      p.gold,
    'terminal.ansiBlue':                        p.teal,
    'terminal.ansiMagenta':                     p.coral,
    'terminal.ansiCyan':                        p.moss,
    'terminal.ansiWhite':                       p.fg0,
    'terminal.ansiBrightBlack':                 p.fg3,
    'terminal.ansiBrightRed':                   '#E07070',
    'terminal.ansiBrightGreen':                 p.moss,
    'terminal.ansiBrightYellow':                p.amber,
    'terminal.ansiBrightBlue':                  '#7ACABA',
    'terminal.ansiBrightMagenta':               '#B89898',
    'terminal.ansiBrightCyan':                  p.teal,
    'terminal.ansiBrightWhite':                 '#E8E4DC',
    'terminal.selectionBackground':             p.bg4,
    'terminalCursor.foreground':                p.cursor,

    // ── Inputs / dropdowns ───────────────────────────────────────────────────
    'input.background':                         p.bg1,
    'input.foreground':                         p.fg0,
    'input.border':                             `${p.fg3}88`,
    'input.placeholderForeground':              p.fg3,
    'inputOption.activeBorder':                 p.sage,
    'inputOption.activeBackground':             `${p.sage}22`,
    'dropdown.background':                      p.bg1,
    'dropdown.foreground':                      p.fg1,
    'dropdown.border':                          `${p.fg3}88`,

    // ── Buttons / badges ─────────────────────────────────────────────────────
    'button.background':                        `${p.sage}44`,
    'button.foreground':                        p.fg0,
    'button.hoverBackground':                   `${p.sage}66`,
    'badge.background':                         p.green,
    'badge.foreground':                         p.bg0,
    'progressBar.background':                   p.sage,

    // ── Lists ────────────────────────────────────────────────────────────────
    'list.activeSelectionBackground':           p.bg4,
    'list.activeSelectionForeground':           p.fg0,
    'list.inactiveSelectionBackground':         p.bg3,
    'list.inactiveSelectionForeground':         p.fg1,
    'list.hoverBackground':                     p.bg5,
    'list.hoverForeground':                     p.fg0,
    'list.focusBackground':                     p.bg4,
    'list.highlightForeground':                 p.sage,
    'list.dropBackground':                      p.bg4,

    // ── Scrollbars ───────────────────────────────────────────────────────────
    'scrollbar.shadow':                         p.shadow,
    'scrollbarSlider.background':               `${p.fg3}55`,
    'scrollbarSlider.hoverBackground':          `${p.fg3}88`,
    'scrollbarSlider.activeBackground':         `${p.sage}44`,

    // ── Breadcrumb ───────────────────────────────────────────────────────────
    'breadcrumb.foreground':                    p.fg2,
    'breadcrumb.focusForeground':               p.teal,
    'breadcrumb.activeSelectionForeground':     p.fg0,
    'breadcrumbPicker.background':              p.bg1,

    // ── Git decorations ──────────────────────────────────────────────────────
    'gitDecoration.addedResourceForeground':    p.green,
    'gitDecoration.modifiedResourceForeground': p.yellow,
    'gitDecoration.deletedResourceForeground':  p.red,
    'gitDecoration.untrackedResourceForeground':p.sage,
    'gitDecoration.ignoredResourceForeground':  p.fg3,
    'gitDecoration.conflictingResourceForeground': p.amber,

    // ── Widgets (suggest, hover, peek) ───────────────────────────────────────
    'editorSuggestWidget.background':           p.bg1,
    'editorSuggestWidget.border':               p.border,
    'editorSuggestWidget.foreground':           p.fg0,
    'editorSuggestWidget.highlightForeground':  p.sage,
    'editorSuggestWidget.selectedBackground':   p.bg4,
    'editorHoverWidget.background':             p.bg1,
    'editorHoverWidget.border':                 p.border,
    'widget.shadow':                            p.shadow,
    'focusBorder':                              `${p.sage}88`,

    // ── Diff editor ──────────────────────────────────────────────────────────
    'diffEditor.insertedTextBackground':        `${p.sage}22`,
    'diffEditor.removedTextBackground':         `${p.red}22`,

    // ── Peek view ────────────────────────────────────────────────────────────
    'peekView.border':                          p.border,
    'peekViewEditor.background':                p.bg1,
    'peekViewEditor.matchHighlightBackground':  `${p.gold}33`,
    'peekViewResult.background':                p.bg2,
    'peekViewResult.fileForeground':            p.sage,
    'peekViewResult.lineForeground':            p.fg1,
    'peekViewResult.matchHighlightBackground':  `${p.gold}33`,
    'peekViewResult.selectionBackground':       p.bg4,
    'peekViewResult.selectionForeground':       p.fg0,
    'peekViewTitle.background':                 p.bg2,
    'peekViewTitleDescription.foreground':      p.fg2,
    'peekViewTitleLabel.foreground':            p.fg0,

    // ── Notifications ────────────────────────────────────────────────────────
    'notifications.background':                 p.bg1,
    'notifications.foreground':                 p.fg1,
    'notifications.border':                     p.border,
    'notificationLink.foreground':              p.teal,
  };
}

module.exports = buildUIColors;
