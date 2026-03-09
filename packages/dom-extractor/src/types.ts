/**
 * Copyright (C) 2025 Alibaba Group Holding Limited
 * All rights reserved.
 */

export type {
	DomNode,
	ElementDomNode,
	FlatDomTree,
	InteractiveElementDomNode,
	TextDomNode,
} from './dom/dom_tree/type'
export type { PageInfo } from './dom/getPageInfo'
export type { DomConfig } from './dom/index'

/**
 * Configuration for DomExtractor
 */
export interface DomExtractorConfig {
	/** Viewport expansion for DOM tree extraction.
	 * -1 means full page (no viewport restriction)
	 * 0 means viewport only
	 * positive values expand the viewport by that many pixels
	 */
	viewportExpansion?: number
	/** Elements to exclude from interactive detection */
	interactiveBlacklist?: (Element | (() => Element))[]
	/** Elements to force include as interactive */
	interactiveWhitelist?: (Element | (() => Element))[]
	/** Additional attributes to include in simplified HTML output */
	includeAttributes?: string[]
	/** Opacity for element highlight overlay (0-1) */
	highlightOpacity?: number
	/** Opacity for highlight label (0-1) */
	highlightLabelOpacity?: number
	/** Enable visual mask overlay during operations (default: false) */
	enableMask?: boolean
}

/**
 * Structured browser state for LLM consumption
 */
export interface BrowserState {
	url: string
	title: string
	/** Page info + scroll position hint */
	header: string
	/** Simplified HTML of interactive elements */
	content: string
	/** Page footer hint */
	footer: string
}

/**
 * Result of an element action
 */
export interface ActionResult {
	success: boolean
	message: string
}

/**
 * Result of DOM extraction
 */
export interface ExtractionResult {
	flatTree: import('./dom/dom_tree/type').FlatDomTree
	simplifiedHTML: string
	selectorMap: Map<number, import('./dom/dom_tree/type').InteractiveElementDomNode>
	elementTextMap: Map<number, string>
}

/**
 * Options for scroll actions
 */
export interface ScrollOptions {
	down: boolean
	numPages: number
	pixels?: number
	index?: number
}

/**
 * Options for horizontal scroll actions
 */
export interface ScrollHorizontallyOptions {
	right: boolean
	pixels: number
	index?: number
}
