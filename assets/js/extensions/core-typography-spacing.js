import { InspectorControls } from '@wordpress/block-editor';
import { PanelBody } from '@wordpress/components';
import { createHigherOrderComponent } from '@wordpress/compose';
import { createElement, Fragment } from '@wordpress/element';
import { addFilter } from '@wordpress/hooks';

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

	return classes.join(' ');
}

function getExtensionStyleVars(attributes = {}) {
	return {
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
}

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
					...((props.wrapperProps && props.wrapperProps.style) || {}),
					...getExtensionStyleVars(props.attributes),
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
			style: {
				...(extraProps.style || {}),
				...getExtensionStyleVars(attributes),
			},
		};
	}
);
