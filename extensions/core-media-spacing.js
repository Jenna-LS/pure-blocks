import { InspectorControls } from '@wordpress/block-editor';
import { createHigherOrderComponent } from '@wordpress/compose';
import { createElement, Fragment } from '@wordpress/element';
import { addFilter } from '@wordpress/hooks';

import {
	SPACING_MARGIN_ATTRIBUTES,
	getSpacingStyleVars,
	renderSpacingPanels,
} from '../modules/spacing';

const SUPPORTED_BLOCKS = ['core/image', 'core/separator'];
const EXTENSION_CLASS = 'pb-spacing-block';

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

	return classes.join(' ');
}

function getExtensionStyleVars(attributes = {}) {
	return getSpacingStyleVars(attributes, {
		includePadding: false,
		includeMargin: true,
		marginTopVar: '--pb-margin-top',
		marginBottomVar: '--pb-margin-bottom',
		marginTopMobileVar: '--pb-margin-top-mobile',
		marginBottomMobileVar: '--pb-margin-bottom-mobile',
	});
}

addFilter(
	'blocks.registerBlockType',
	'pure-blocks/core-media-spacing-attributes',
	(settings, name) => {
		if (!isSupportedBlock(name)) {
			return settings;
		}

		return {
			...settings,
			attributes: {
				...(settings.attributes || {}),
				...SPACING_MARGIN_ATTRIBUTES,
			},
		};
	}
);

addFilter(
	'editor.BlockEdit',
	'pure-blocks/core-media-spacing-inspector',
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
	}, 'withPureBlocksCoreMediaSpacingInspector')
);

addFilter(
	'editor.BlockListBlock',
	'pure-blocks/core-media-spacing-editor-props',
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
	}, 'withPureBlocksCoreMediaSpacingEditorProps')
);

addFilter(
	'blocks.getSaveContent.extraProps',
	'pure-blocks/core-media-spacing-save-props',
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
