import {
	__experimentalToolsPanel as ToolsPanel,
	__experimentalToolsPanelItem as ToolsPanelItem,
	RangeControl,
} from '@wordpress/components';
import { createElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

export const TYPOGRAPHY_ATTRIBUTES = {
	mobileFontSize: {
		type: 'number',
		default: null,
	},
	lineHeight: {
		type: 'number',
		default: null,
	},
};

export function getTypographyStyleVars(
	attributes,
	{
		lineHeightVar = '--pb-line-height',
		mobileFontSizeVar = '--pb-font-size-mobile',
	} = {}
) {
	const style = {};

	if (attributes.lineHeight != null) {
		style[lineHeightVar] = String(attributes.lineHeight);
	}

	if (attributes.mobileFontSize != null) {
		style[mobileFontSizeVar] = `${attributes.mobileFontSize}px`;
	}

	return style;
}

export function renderTypographyPanels({ attributes, setAttributes }) {
	return createElement(
		ToolsPanel,
		{
			label: __('Additional Typography'),
			className: 'pb-additional-typography-panel',
			resetAll: () =>
				setAttributes({
					lineHeight: null,
					mobileFontSize: null,
				}),
		},
		createElement(
			ToolsPanelItem,
			{
				label: __('Line Height'),
				hasValue: () => attributes.lineHeight != null,
				onDeselect: () => setAttributes({ lineHeight: null }),
				isShownByDefault: true,
			},
			createElement(RangeControl, {
				label: __('Line Height'),
				value: attributes.lineHeight != null ? attributes.lineHeight : 1.5,
				onChange: (value) => setAttributes({ lineHeight: value }),
				min: 0.8,
				max: 3,
				step: 0.1,
				allowReset: true,
			})
		),
		createElement(
			ToolsPanelItem,
			{
				label: __('Font Size (Mobile, px)'),
				hasValue: () => attributes.mobileFontSize != null,
				onDeselect: () => setAttributes({ mobileFontSize: null }),
				isShownByDefault: true,
			},
			createElement(RangeControl, {
				label: __('Font Size (Mobile, px)'),
				value:
					attributes.mobileFontSize != null ? attributes.mobileFontSize : 16,
				onChange: (value) => setAttributes({ mobileFontSize: value }),
				min: 8,
				max: 120,
				step: 1,
				allowReset: true,
			})
		)
	);
}
