/**
 * Copyright (C) 2025 Alibaba Group Holding Limited
 * All rights reserved.
 *
 * PageController - Thin wrapper around DomExtractor for page-agent.
 * Adds React-specific patches and maintains backward compatibility.
 */
import {
	DomExtractor,
	type ActionResult,
	type BrowserState,
	type DomExtractorConfig,
	type ExtractionResult,
	type ScrollHorizontallyOptions,
	type ScrollOptions,
} from '@page-agent/dom-extractor'
import { patchReact } from './patches/react'

/**
 * Configuration for PageController
 */
export type PageControllerConfig = DomExtractorConfig

/**
 * PageController manages DOM state and element interactions.
 * Extends DomExtractor with page-agent specific patches.
 *
 * @lifecycle
 * - beforeUpdate: Emitted before the DOM tree is updated.
 * - afterUpdate: Emitted after the DOM tree is updated.
 */
export class PageController extends DomExtractor {
	constructor(config: PageControllerConfig = {}) {
		super(config)
		patchReact(this)
	}

	// ======= Backward Compatibility Methods =======

	/**
	 * Update DOM tree, returns simplified HTML for LLM.
	 * This is an alias for extract() to maintain backward compatibility.
	 * Emits beforeUpdate/afterUpdate events for backward compatibility.
	 * @deprecated Use extract() instead
	 */
	async updateTree(): Promise<string> {
		this.dispatchEvent(new Event('beforeUpdate'))
		const result = await super.extract()
		this.dispatchEvent(new Event('afterUpdate'))
		return result.simplifiedHTML
	}

	/**
	 * Override extract to also emit beforeUpdate/afterUpdate for backward compatibility
	 */
	override async extract() {
		this.dispatchEvent(new Event('beforeUpdate'))
		const result = await super.extract()
		this.dispatchEvent(new Event('afterUpdate'))
		return result
	}
}

// Re-export types for convenience
export type { ActionResult, BrowserState, ExtractionResult, ScrollHorizontallyOptions, ScrollOptions }

// Re-export all from dom-extractor for backward compatibility
export {
	cleanUpHighlights,
	clickElement,
	flatTreeToString,
	getAllTextTillNextClickableElement,
	getElementByIndex,
	getElementTextMap,
	getFlatTree,
	getPageInfo,
	getSelectorMap,
	inputTextElement,
	isPageDark,
	movePointerToElement,
	scrollHorizontally,
	scrollIntoViewIfNeeded,
	scrollVertically,
	selectOptionElement,
	SimulatorMask,
	VIEWPORT_EXPANSION,
	waitFor,
} from '@page-agent/dom-extractor'

export type {
	DomConfig,
	DomNode,
	ElementDomNode,
	FlatDomTree,
	InteractiveElementDomNode,
	PageInfo,
	TextDomNode,
} from '@page-agent/dom-extractor'
