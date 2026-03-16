import { InspectorControls } from '@wordpress/block-editor';
import { createHigherOrderComponent } from '@wordpress/compose';
import { createElement, Fragment } from '@wordpress/element';
import { addFilter } from '@wordpress/hooks';
import { PanelBody, RangeControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

import {
	SPACING_MARGIN_ATTRIBUTES,
	getSpacingStyleVars,
	renderSpacingPanels,
} from '../modules/spacing';

const SUPPORTED_BLOCKS = ['core/columns'];
const EXTENSION_CLASS = 'pb-columns-block';

const LAYOUT_ATTRIBUTES = {
	gap: {
		type: 'number',
		default: 32,
	},
	mobileGap: {
		type: 'number',
		default: null,
	},
};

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
	return {
		...getSpacingStyleVars(attributes, {
			includePadding: false,
			includeMargin: true,
			marginTopVar: '--pb-margin-top',
			marginBottomVar: '--pb-margin-bottom',
			marginTopMobileVar: '--pb-margin-top-mobile',
			marginBottomMobileVar: '--pb-margin-bottom-mobile',
		}),
		'--pb-columns-gap': `${attributes.gap != null ? attributes.gap : 32}px`,
		...(attributes.mobileGap != null
			? { '--pb-columns-gap-mobile': `${attributes.mobileGap}px` }
			: {}),
	};
}

function renderLayoutPanel(attributes, setAttributes) {
	return createElement(
		PanelBody,
		{ title: __('Layout'), initialOpen: false },
		createElement(RangeControl, {
			label: __('Gap (px)'),
			value: attributes.gap != null ? attributes.gap : 32,
			onChange: (value) => setAttributes({ gap: value ?? 32 }),
			min: 0,
			max: 120,
			step: 4,
		}),
		createElement(
			'div',
			{ className: 'pb-layout-subheading' },
			__('Mobile')
		),
		createElement(RangeControl, {
			label: __('Mobile Gap (px)'),
			value:
				attributes.mobileGap != null ? attributes.mobileGap : attributes.gap,
			onChange: (value) => setAttributes({ mobileGap: value }),
			min: 0,
			max: 120,
			step: 4,
		})
	);
}

addFilter(
	'blocks.registerBlockType',
	'pure-blocks/core-columns-layout-attributes',
	(settings, name) => {
		if (!isSupportedBlock(name)) {
			return settings;
		}

		return {
			...settings,
			attributes: {
				...(settings.attributes || {}),
				...SPACING_MARGIN_ATTRIBUTES,
				...LAYOUT_ATTRIBUTES,
			},
		};
	}
);

addFilter(
	'editor.BlockEdit',
	'pure-blocks/core-columns-layout-inspector',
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
					renderLayoutPanel(props.attributes, props.setAttributes),
					renderSpacingPanels({
						attributes: props.attributes,
						setAttributes: props.setAttributes,
						supportsPadding: false,
						supportsMargin: true,
					})
				)
			);
		};
	}, 'withPureBlocksCoreColumnsLayoutInspector')
);

addFilter(
	'editor.BlockListBlock',
	'pure-blocks/core-columns-layout-editor-props',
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
	}, 'withPureBlocksCoreColumnsLayoutEditorProps')
);

addFilter(
	'blocks.getSaveContent.extraProps',
	'pure-blocks/core-columns-layout-save-props',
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
