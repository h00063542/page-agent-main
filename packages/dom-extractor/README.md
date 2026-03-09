# @page-agent/dom-extractor

DOM extraction and simplification library for LLM consumption. Extract interactive elements from web pages and convert them to LLM-readable text format.

## Installation

```bash
npm install @page-agent/dom-extractor
```

## Quick Start

```typescript
import { DomExtractor } from '@page-agent/dom-extractor'

// Create extractor instance
const extractor = new DomExtractor({
  viewportExpansion: -1, // -1 for full page, 0 for viewport only
  enableMask: true,      // Enable visual overlay during automation
})

// Extract DOM and get simplified HTML
const result = await extractor.extract()
console.log(result.simplifiedHTML)
// Output:
// [0]<a aria-label=Home>Home Page />
// [1]<input placeholder=Search />
// [2]<button>Submit />

// Get full browser state (with header/footer for scroll context)
const state = await extractor.getBrowserState()
console.log(state.header)  // Page info + scroll hints
console.log(state.content) // Simplified HTML
console.log(state.footer)  // Scroll hints

// Perform element actions by index
await extractor.clickElement(0)
await extractor.inputText(1, 'search query')
await extractor.scroll({ down: true, numPages: 1 })

// Clean up
extractor.dispose()
```

## Using Individual Functions

You can also use the extraction functions directly without the class wrapper:

```typescript
import {
  getFlatTree,
  flatTreeToString,
  getSelectorMap,
  getPageInfo,
  cleanUpHighlights,
  clickElement,
  inputTextElement,
} from '@page-agent/dom-extractor'

// Extract DOM tree
const flatTree = getFlatTree({ viewportExpansion: -1 })

// Convert to LLM-readable text
const simplifiedHTML = flatTreeToString(flatTree)

// Get element index mapping
const selectorMap = getSelectorMap(flatTree)

// Perform actions on elements
const element = selectorMap.get(0)?.ref
if (element) {
  await clickElement(element)
}

// Clean up highlights when done
cleanUpHighlights()
```

## API Reference

### DomExtractor Class

#### Constructor Options

```typescript
interface DomExtractorConfig {
  viewportExpansion?: number     // -1: full page, 0: viewport only, >0: expand by pixels
  interactiveBlacklist?: Element[] // Elements to exclude
  interactiveWhitelist?: Element[] // Elements to force include
  includeAttributes?: string[]   // Additional attributes to include in output
  highlightOpacity?: number      // Highlight overlay opacity (0-1)
  highlightLabelOpacity?: number // Label opacity (0-1)
  enableMask?: boolean           // Enable visual mask during automation
}
```

#### Methods

- `extract()` - Extract DOM and return `{ flatTree, simplifiedHTML, selectorMap, elementTextMap }`
- `getBrowserState()` - Get full browser state with header/footer for LLM context
- `getPageInfo()` - Get page dimensions and scroll position
- `clickElement(index)` - Click element by index
- `inputText(index, text)` - Input text into element
- `selectOption(index, optionText)` - Select dropdown option
- `scroll({ down, numPages, pixels?, index? })` - Vertical scroll
- `scrollHorizontally({ right, pixels, index? })` - Horizontal scroll
- `cleanUpHighlights()` - Remove all highlight overlays
- `showMask()` / `hideMask()` - Control visual mask
- `dispose()` - Clean up resources

### Exported Functions

#### DOM Extraction
- `getFlatTree(config)` - Extract DOM into flat tree structure
- `flatTreeToString(tree, includeAttrs?)` - Convert tree to LLM text format
- `getSelectorMap(tree)` - Get index → element mapping
- `getElementTextMap(html)` - Get index → text description mapping
- `getPageInfo()` - Get page size and scroll info
- `cleanUpHighlights()` - Remove highlight overlays

#### Element Actions
- `clickElement(element)` - Simulate click
- `inputTextElement(element, text)` - Input text
- `selectOptionElement(element, text)` - Select option
- `scrollVertically(down, amount, element?)` - Vertical scroll
- `scrollHorizontally(right, amount, element?)` - Horizontal scroll

### Types

```typescript
interface FlatDomTree {
  rootId: string
  map: Record<string, DomNode>
}

interface BrowserState {
  url: string
  title: string
  header: string  // Page info + scroll context
  content: string // Simplified HTML
  footer: string  // Scroll context
}

interface ActionResult {
  success: boolean
  message: string
}
```

## Output Format

The simplified HTML format is designed for LLM consumption:

```
[0]<a aria-label=Home>Home Page />
[1]<input placeholder=Search type=text />
*[2]<button>New Submit Button />
Plain text content here
[3]<div data-scrollable="top=0, bottom=500">Scrollable content />
```

- `[index]` - Interactive element with index for operations
- `*[index]` - Newly appeared element (marked with asterisk)
- `<tag attrs>text />` - Element with filtered attributes and text
- `data-scrollable` - Scrollable container with scroll distances
- Plain text - Visible text content

## License

MIT
