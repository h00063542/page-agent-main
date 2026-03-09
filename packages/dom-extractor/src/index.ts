/**
 * Copyright (C) 2025 Alibaba Group Holding Limited
 * All rights reserved.
 *
 * @page-agent/dom-extractor
 *
 * DOM extraction and simplification library for LLM consumption.
 * Extract interactive elements from web pages and convert them to LLM-readable text format.
 */

export { DomExtractor } from './DomExtractor'
export type { DomExtractorConfig } from './DomExtractor'

// Types
export type {
	ActionResult,
	BrowserState,
	DomConfig,
	DomNode,
	ElementDomNode,
	ExtractionResult,
	FlatDomTree,
	InteractiveElementDomNode,
	PageInfo,
	ScrollHorizontallyOptions,
	ScrollOptions,
	TextDomNode,
} from './types'

// DOM extraction utilities
export {
	cleanUpHighlights,
	flatTreeToString,
	getAllTextTillNextClickableElement,
	getElementTextMap,
	getFlatTree,
	getSelectorMap,
} from './dom'
export { getPageInfo } from './dom/getPageInfo'

// Element actions
export {
	clickElement,
	getElementByIndex,
	inputTextElement,
	movePointerToElement,
	scrollHorizontally,
	scrollIntoViewIfNeeded,
	scrollVertically,
	selectOptionElement,
	waitFor,
} from './actions'

// Mask utilities
export { isPageDark, SimulatorMask } from './mask'

// Constants
export { VIEWPORT_EXPANSION } from './constants'
