import { InspectorControls } from '@wordpress/block-editor';
import { registerBlockStyle } from '@wordpress/blocks';
import { PanelBody, ToggleControl } from '@wordpress/components';
import { createHigherOrderComponent } from '@wordpress/compose';
import { createElement, Fragment, useEffect } from '@wordpress/element';
import { addFilter } from '@wordpress/hooks';
import domReady from '@wordpress/dom-ready';

import {
	SPACING_MARGIN_ATTRIBUTES,
	getSpacingStyleVars,
	renderSpacingPanels,
} from '../modules/spacing';
import {
	TYPOGRAPHY_ATTRIBUTES,
	getTypographyStyleVars,
	renderTypographyPanels,
} from '../modules/typography';

const SUPPORTED_BLOCKS = ['core/heading', 'core/paragraph', 'core/list'];
const EXTENSION_CLASS = 'pb-rich-text-block';
const H1_PRESET_MARKER = 'h1';
const H2_PRESET_MARKER = 'h2';
const PARAGRAPH_PRESET_MARKER = 'text';
const PARAGRAPH_OVERLINE_PRESET_MARKER = 'overline';
const OVERLINE_STYLE_CLASS = 'is-style-overline';

function isHeadingBlock(name) {
	return name === 'core/heading';
}

function isParagraphBlock(name) {
	return name === 'core/paragraph';
}

function hasOverlineStyle(attributes = {}) {
	return (attributes.className || '')
		.split(' ')
		.includes(OVERLINE_STYLE_CLASS);
}

function normalizeHexColor(color) {
	if (!color || typeof color !== 'string') {
		return null;
	}

	const value = color.trim();

	if (/^#([0-9a-f]{3})$/i.test(value)) {
		return `#${value
			.slice(1)
			.split('')
			.map((char) => char + char)
			.join('')}`;
	}

	if (/^#([0-9a-f]{6})$/i.test(value)) {
		return value;
	}

	return null;
}

function colorWithAlpha(color, alpha = 0.6) {
	const hex = normalizeHexColor(color);

	if (!hex) {
		return color || `rgba(23, 32, 61, ${alpha})`;
	}

	const r = parseInt(hex.slice(1, 3), 16);
	const g = parseInt(hex.slice(3, 5), 16);
	const b = parseInt(hex.slice(5, 7), 16);

	return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getTextColor(attributes = {}, fallback = '#17203D') {
	return attributes?.style?.color?.text || fallback;
}

function getHeadingPresetAttributes(attributes = {}) {
	const style = attributes.style || {};
	const color = style.color || {};
	const typography = style.typography || {};

	return {
		style: {
			...style,
			color: {
				...color,
				text: '#393d4f',
			},
			typography: {
				...typography,
				fontSize: '50px',
				fontWeight: '600',
				letterSpacing: '-1px',
			},
		},
		lineHeight: 1.2,
		mobileFontSize: 36,
		pbHeadingPresetApplied: H1_PRESET_MARKER,
	};
}

function getHeadingH2PresetAttributes(attributes = {}) {
	const style = attributes.style || {};
	const color = style.color || {};
	const typography = style.typography || {};

	return {
		style: {
			...style,
			color: {
				...color,
				text: '#393d4f',
			},
			typography: {
				...typography,
				fontSize: '40px',
				fontWeight: '600',
			},
		},
		lineHeight: 1.3,
		mobileFontSize: 32,
		marginBottom: 16,
		pbHeadingPresetApplied: H2_PRESET_MARKER,
	};
}

function getParagraphPresetAttributes(attributes = {}) {
	const style = attributes.style || {};
	const color = style.color || {};
	const typography = style.typography || {};

	return {
		style: {
			...style,
			color: {
				...color,
				text: '#1B2035',
			},
			typography: {
				...typography,
				fontSize: '16px',
				fontWeight: '500',
			},
		},
		lineHeight: 1.5,
		marginBottom: 20,
		marginBottomMobile: 20,
		pbParagraphPresetApplied: PARAGRAPH_PRESET_MARKER,
	};
}

function getParagraphOverlinePresetAttributes(attributes = {}) {
	const style = attributes.style || {};
	const color = style.color || {};
	const typography = style.typography || {};

	return {
		style: {
			...style,
			color: {
				...color,
				text: getTextColor(attributes, '#17203D'),
			},
			typography: {
				...typography,
				fontSize: '16px',
				fontWeight: '700',
				letterSpacing: '0.1em',
			},
		},
		lineHeight: 1.36,
		marginBottom: 0,
		marginBottomMobile: 0,
		pbOverlineBorder: false,
		pbParagraphPresetApplied: PARAGRAPH_OVERLINE_PRESET_MARKER,
	};
}

function isSupportedBlock(name) {
	return SUPPORTED_BLOCKS.includes(name);
}

function hasValue(value) {
	return value !== undefined && value !== null && value !== '';
}

function getExtensionClassNames(attributes = {}) {
	const classes = [EXTENSION_CLASS];

	if (hasValue(attributes.marginTop)) {
		classes.push('has-pb-margin-top');
	}

	if (hasValue(attributes.marginBottom)) {
		classes.push('has-pb-margin-bottom');
	}

	if (hasValue(attributes.marginTopMobile)) {
		classes.push('has-pb-margin-top-mobile');
	}

	if (hasValue(attributes.marginBottomMobile)) {
		classes.push('has-pb-margin-bottom-mobile');
	}

	if (hasValue(attributes.lineHeight)) {
		classes.push('has-pb-line-height');
	}

	if (hasValue(attributes.mobileFontSize)) {
		classes.push('has-pb-font-size-mobile');
	}

	if (attributes.pbOverlineBorder && hasOverlineStyle(attributes)) {
		classes.push('has-pb-overline-border');
	}

	return classes.join(' ');
}

function getExtensionStyleVars(attributes = {}) {
	const styleVars = {
		...getSpacingStyleVars(attributes, {
			includePadding: false,
			includeMargin: true,
			marginTopVar: '--pb-margin-top',
			marginBottomVar: '--pb-margin-bottom',
			marginTopMobileVar: '--pb-margin-top-mobile',
			marginBottomMobileVar: '--pb-margin-bottom-mobile',
		}),
		...getTypographyStyleVars(attributes, {
			lineHeightVar: '--pb-line-height',
			mobileFontSizeVar: '--pb-font-size-mobile',
		}),
	};

	if (hasOverlineStyle(attributes)) {
		const textColor = getTextColor(attributes, '#17203D');
		styleVars['--pb-overline-border-color'] = textColor;
		styleVars['--pb-overline-muted-color'] = colorWithAlpha(textColor, 0.6);
	}

	return styleVars;
}

function getMergedStyleProps(attributes = {}, existingStyle = {}) {
	return {
		...(existingStyle || {}),
		...getExtensionStyleVars(attributes),
	};
}

domReady(() => {
	registerBlockStyle('core/paragraph', {
		name: 'overline',
		label: 'Overline',
	});
});

addFilter(
	'blocks.registerBlockType',
	'pure-blocks/core-text-attributes',
	(settings, name) => {
		if (!isSupportedBlock(name)) {
			return settings;
		}

		return {
			...settings,
			attributes: {
				...(settings.attributes || {}),
				...SPACING_MARGIN_ATTRIBUTES,
				...TYPOGRAPHY_ATTRIBUTES,
				...(isHeadingBlock(name)
					? {
							pbHeadingPresetApplied: {
								type: 'string',
								default: '',
							},
					  }
					: {}),
				...(isParagraphBlock(name)
					? {
							pbParagraphPresetApplied: {
								type: 'string',
								default: '',
							},
							pbOverlineBorder: {
								type: 'boolean',
								default: false,
							},
					  }
					: {}),
			},
		};
	}
);

addFilter(
	'editor.BlockEdit',
	'pure-blocks/core-text-inspector',
	createHigherOrderComponent((BlockEdit) => {
		return (props) => {
			if (!isSupportedBlock(props.name)) {
				return createElement(BlockEdit, props);
			}

			useEffect(() => {
				if (!isHeadingBlock(props.name)) {
					return;
				}

				if (
					props.attributes.level === 1 &&
					props.attributes.pbHeadingPresetApplied !== H1_PRESET_MARKER
				) {
					props.setAttributes(getHeadingPresetAttributes(props.attributes));
					return;
				}

				if (
					props.attributes.level === 2 &&
					props.attributes.pbHeadingPresetApplied !== H2_PRESET_MARKER
				) {
					props.setAttributes(getHeadingH2PresetAttributes(props.attributes));
				}
			}, [
				props.name,
				props.attributes.level,
				props.attributes.pbHeadingPresetApplied,
			]);

			useEffect(() => {
				if (!isParagraphBlock(props.name)) {
					return;
				}

				if (
					hasOverlineStyle(props.attributes) &&
					props.attributes.pbParagraphPresetApplied !==
						PARAGRAPH_OVERLINE_PRESET_MARKER
				) {
					props.setAttributes(
						getParagraphOverlinePresetAttributes(props.attributes)
					);
					return;
				}

				if (
					!hasOverlineStyle(props.attributes) &&
					props.attributes.pbParagraphPresetApplied !== PARAGRAPH_PRESET_MARKER
				) {
					props.setAttributes(getParagraphPresetAttributes(props.attributes));
				}
			}, [
				props.name,
				props.attributes.className,
				props.attributes.pbParagraphPresetApplied,
			]);

				return createElement(
					Fragment,
					{},
					createElement(BlockEdit, props),
					createElement(
						InspectorControls,
						{ group: 'typography' },
						renderTypographyPanels({
							attributes: props.attributes,
							setAttributes: props.setAttributes,
						})
					),
					createElement(
						InspectorControls,
						{ group: 'styles' },
						isParagraphBlock(props.name) && hasOverlineStyle(props.attributes)
							? createElement(
									PanelBody,
									{ title: 'Overline', initialOpen: true },
									createElement(ToggleControl, {
										label: 'Border',
										checked: !!props.attributes.pbOverlineBorder,
										onChange: (value) =>
											props.setAttributes({ pbOverlineBorder: value }),
									})
							  )
							: null
					),
					createElement(
						InspectorControls,
						{},
						renderSpacingPanels({
							attributes: props.attributes,
							setAttributes: props.setAttributes,
							supportsPadding: false,
						supportsMargin: true,
					})
				)
			);
		};
	}, 'withPureBlocksCoreTextInspector')
);

addFilter(
	'editor.BlockListBlock',
	'pure-blocks/core-text-editor-props',
	createHigherOrderComponent((BlockListBlock) => {
		return (props) => {
			if (!isSupportedBlock(props.name)) {
				return createElement(BlockListBlock, props);
			}

			const className = [props.className, getExtensionClassNames(props.attributes)]
				.filter(Boolean)
				.join(' ');

			const wrapperProps = {
				...(props.wrapperProps || {}),
				style: {
					...getMergedStyleProps(
						props.attributes,
						(props.wrapperProps && props.wrapperProps.style) || {}
					),
				},
			};

			return createElement(BlockListBlock, {
				...props,
				className,
				wrapperProps,
			});
		};
	}, 'withPureBlocksCoreTextEditorProps')
);

addFilter(
	'blocks.getSaveContent.extraProps',
	'pure-blocks/core-text-save-props',
	(extraProps, blockType, attributes) => {
		if (!isSupportedBlock(blockType.name)) {
			return extraProps;
		}

		return {
			...extraProps,
			className: [extraProps.className, getExtensionClassNames(attributes)]
				.filter(Boolean)
				.join(' '),
			style: getMergedStyleProps(attributes, extraProps.style || {}),
		};
	}
);
