import { PanelBody, RangeControl } from '@wordpress/components';
import { createElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

export const SPACING_PADDING_ATTRIBUTES = {
	paddingTop: {
		type: 'number',
		default: 0,
	},
	paddingBottom: {
		type: 'number',
		default: 0,
	},
	paddingTopMobile: {
		type: 'number',
		default: null,
	},
	paddingBottomMobile: {
		type: 'number',
		default: null,
	},
};

export const SPACING_MARGIN_ATTRIBUTES = {
	marginTop: {
		type: 'number',
		default: null,
	},
	marginBottom: {
		type: 'number',
		default: null,
	},
	marginTopMobile: {
		type: 'number',
		default: null,
	},
	marginBottomMobile: {
		type: 'number',
		default: null,
	},
};

export const SPACING_ATTRIBUTES = SPACING_PADDING_ATTRIBUTES;

export function getSpacingStyleVars(
	attributes,
	{
		includePadding = true,
		includeMargin = false,
		topVar = '--pb-padding-top',
		bottomVar = '--pb-padding-bottom',
		topMobileVar = '--pb-padding-top-mobile',
		bottomMobileVar = '--pb-padding-bottom-mobile',
		marginTopVar = '--pb-margin-top',
		marginBottomVar = '--pb-margin-bottom',
		marginTopMobileVar = '--pb-margin-top-mobile',
		marginBottomMobileVar = '--pb-margin-bottom-mobile',
	} = {}
) {
	const style = {};

	if (includePadding) {
		const top = attributes.paddingTop != null ? attributes.paddingTop : 0;
		const bottom =
			attributes.paddingBottom != null ? attributes.paddingBottom : 0;

		style[topVar] = `${top}px`;
		style[bottomVar] = `${bottom}px`;

		if (attributes.paddingTopMobile != null) {
			style[topMobileVar] = `${attributes.paddingTopMobile}px`;
		}

		if (attributes.paddingBottomMobile != null) {
			style[bottomMobileVar] = `${attributes.paddingBottomMobile}px`;
		}
	}

	if (includeMargin) {
		if (attributes.marginTop != null) {
			style[marginTopVar] = `${attributes.marginTop}px`;
		}

		if (attributes.marginBottom != null) {
			style[marginBottomVar] = `${attributes.marginBottom}px`;
		}

		if (attributes.marginTopMobile != null) {
			style[marginTopMobileVar] = `${attributes.marginTopMobile}px`;
		}

		if (attributes.marginBottomMobile != null) {
			style[marginBottomMobileVar] = `${attributes.marginBottomMobile}px`;
		}
	}

	return style;
}

export function renderSpacingPanels({
	attributes,
	setAttributes,
	supportsPadding = true,
	supportsMargin = false,
}) {
	if (!supportsPadding && !supportsMargin) {
		return [];
	}

	const controls = [];

	if (supportsPadding) {
		controls.push(
			createElement(RangeControl, {
				key: 'padding-top',
				label: __('Padding Top (px)'),
				value: attributes.paddingTop != null ? attributes.paddingTop : 0,
				onChange: (value) => setAttributes({ paddingTop: value ?? 0 }),
				min: 0,
				max: 240,
				step: 1,
			}),
			createElement(RangeControl, {
				key: 'padding-bottom',
				label: __('Padding Bottom (px)'),
				value:
					attributes.paddingBottom != null ? attributes.paddingBottom : 0,
				onChange: (value) => setAttributes({ paddingBottom: value ?? 0 }),
				min: 0,
				max: 240,
				step: 1,
			})
		);
	}

	if (supportsMargin) {
		controls.push(
			createElement(RangeControl, {
				key: 'margin-top',
				label: __('Margin Top (px)'),
				value: attributes.marginTop != null ? attributes.marginTop : 0,
				onChange: (value) => setAttributes({ marginTop: value }),
				min: 0,
				max: 240,
				step: 1,
				allowReset: true,
			}),
			createElement(RangeControl, {
				key: 'margin-bottom',
				label: __('Margin Bottom (px)'),
				value:
					attributes.marginBottom != null ? attributes.marginBottom : 0,
				onChange: (value) => setAttributes({ marginBottom: value }),
				min: 0,
				max: 240,
				step: 1,
				allowReset: true,
			})
		);
	}

	controls.push(
		createElement(
			'div',
			{ key: 'spacing-mobile-heading', className: 'pb-spacing-subheading' },
			__('Mobile')
		)
	);

	if (supportsPadding) {
		controls.push(
			createElement(RangeControl, {
				key: 'padding-top-mobile',
				label: __('Padding Top (px)'),
				value:
					attributes.paddingTopMobile != null
						? attributes.paddingTopMobile
						: attributes.paddingTop,
				onChange: (value) => setAttributes({ paddingTopMobile: value }),
				min: 0,
				max: 240,
				step: 1,
			}),
			createElement(RangeControl, {
				key: 'padding-bottom-mobile',
				label: __('Padding Bottom (px)'),
				value:
					attributes.paddingBottomMobile != null
						? attributes.paddingBottomMobile
						: attributes.paddingBottom,
				onChange: (value) => setAttributes({ paddingBottomMobile: value }),
				min: 0,
				max: 240,
				step: 1,
			})
		);
	}

	if (supportsMargin) {
		controls.push(
			createElement(RangeControl, {
				key: 'margin-top-mobile',
				label: __('Margin Top (px)'),
				value:
					attributes.marginTopMobile != null
						? attributes.marginTopMobile
						: attributes.marginTop || 0,
				onChange: (value) => setAttributes({ marginTopMobile: value }),
				min: 0,
				max: 240,
				step: 1,
				allowReset: true,
			}),
			createElement(RangeControl, {
				key: 'margin-bottom-mobile',
				label: __('Margin Bottom (px)'),
				value:
					attributes.marginBottomMobile != null
						? attributes.marginBottomMobile
						: attributes.marginBottom || 0,
				onChange: (value) => setAttributes({ marginBottomMobile: value }),
				min: 0,
				max: 240,
				step: 1,
				allowReset: true,
			})
		);
	}

	return [
		createElement(
			PanelBody,
			{
				title: __('Spacing'),
				initialOpen: false,
				key: supportsMargin && !supportsPadding ? 'spacing-margin' : 'spacing-padding',
				className: 'pb-spacing-panel',
			},
			controls
		),
	];
}
