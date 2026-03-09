/**
 * Copyright (C) 2025 Alibaba Group Holding Limited
 * All rights reserved.
 */

/**
 * Checks for common dark mode CSS classes on the html or body elements.
 */
function hasDarkModeClass() {
	const DEFAULT_DARK_MODE_CLASSES = ['dark', 'dark-mode', 'theme-dark', 'night', 'night-mode']

	const htmlElement = document.documentElement
	const bodyElement = document.body || document.documentElement

	for (const className of DEFAULT_DARK_MODE_CLASSES) {
		if (htmlElement.classList.contains(className) || bodyElement?.classList.contains(className)) {
			return true
		}
	}

	const darkThemeAttribute = htmlElement.getAttribute('data-theme')
	if (darkThemeAttribute?.toLowerCase().includes('dark')) {
		return true
	}

	return false
}

/**
 * Parses an RGB or RGBA color string and returns an object with r, g, b properties.
 */
function parseRgbColor(colorString: string) {
	const rgbMatch = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(colorString)
	if (!rgbMatch) {
		return null
	}
	return {
		r: parseInt(rgbMatch[1]),
		g: parseInt(rgbMatch[2]),
		b: parseInt(rgbMatch[3]),
	}
}

/**
 * Determines if a color is "dark" based on its calculated luminance.
 */
function isColorDark(colorString: string, threshold = 128) {
	if (!colorString || colorString === 'transparent' || colorString.startsWith('rgba(0, 0, 0, 0)')) {
		return false
	}

	const rgb = parseRgbColor(colorString)
	if (!rgb) {
		return false
	}

	const luminance = 0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b

	return luminance < threshold
}

/**
 * Checks the background color of the body element to determine if the page is dark.
 */
function isBackgroundDark() {
	const htmlStyle = window.getComputedStyle(document.documentElement)
	const bodyStyle = window.getComputedStyle(document.body || document.documentElement)

	const htmlBgColor = htmlStyle.backgroundColor
	const bodyBgColor = bodyStyle.backgroundColor

	if (isColorDark(bodyBgColor)) {
		return true
	} else if (bodyBgColor === 'transparent' || bodyBgColor.startsWith('rgba(0, 0, 0, 0)')) {
		return isColorDark(htmlBgColor)
	}

	return false
}

/**
 * A comprehensive function to determine if the page is currently in a dark theme.
 * It combines class checking and background color analysis.
 */
export function isPageDark() {
	try {
		if (hasDarkModeClass()) {
			return true
		}

		if (isBackgroundDark()) {
			return true
		}

		return false
	} catch (error) {
		console.warn('Error determining if page is dark:', error)
		return false
	}
}
