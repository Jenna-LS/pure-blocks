import { PanelBody, RangeControl, SelectControl } from '@wordpress/components';
import { createElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

export const LAYOUT_ATTRIBUTES = {
	alignment: {
		type: 'string',
		default: 'left',
	},
	mobileAlignment: {
		type: 'string',
		default: '',
	},
	direction: {
		type: 'string',
		default: 'row',
	},
	mobileDirection: {
		type: 'string',
		default: '',
	},
	gap: {
		type: 'number',
		default: 16,
	},
	mobileGap: {
		type: 'number',
		default: null,
	},
};

export const ALIGNMENT_OPTIONS = [
	{ value: 'center', label: __('Center') },
	{ value: 'left', label: __('Left') },
	{ value: 'right', label: __('Right') },
];

export const DIRECTION_OPTIONS = [
	{ value: 'row', label: __('Row') },
	{ value: 'column', label: __('Column') },
];

export const MOBILE_DIRECTION_OPTIONS = [
	{ value: '', label: __('Wrap (default)') },
	{ value: 'row', label: __('Row') },
	{ value: 'column', label: __('Column') },
];

export function getLayoutClassNames(
	attributes,
	{ baseClass, defaultAlignment = 'left', defaultDirection = 'row' } = {}
) {
	const classNames = [];

	if (baseClass) {
		classNames.push(baseClass);
		classNames.push(
			`${baseClass}--align-${attributes.alignment || defaultAlignment}`
		);
		classNames.push(
			`${baseClass}--direction-${attributes.direction || defaultDirection}`
		);

		if (attributes.mobileAlignment) {
			classNames.push(
				`${baseClass}--mobile-align-${attributes.mobileAlignment}`
			);
		}

		if (attributes.mobileDirection) {
			classNames.push(
				`${baseClass}--mobile-direction-${attributes.mobileDirection}`
			);
		}
	}

	return classNames;
}

export function getLayoutStyleVars(
	attributes,
	{
		gapVar = '--pb-layout-gap',
		mobileGapVar = '--pb-layout-gap-mobile',
		defaultGap = 16,
	} = {}
) {
	const style = {};

	style[gapVar] = `${attributes.gap != null ? attributes.gap : defaultGap}px`;

	if (attributes.mobileGap != null) {
		style[mobileGapVar] = `${attributes.mobileGap}px`;
	}

	return style;
}

export function renderLayoutPanels({ attributes, setAttributes }) {
	return [
		createElement(
			PanelBody,
			{ title: __('Layout'), initialOpen: true, key: 'layout' },
			createElement(SelectControl, {
				label: __('Alignment'),
				value: attributes.alignment,
				options: ALIGNMENT_OPTIONS,
				onChange: (value) => setAttributes({ alignment: value }),
			}),
			createElement(SelectControl, {
				label: __('Direction'),
				value: attributes.direction,
				options: DIRECTION_OPTIONS,
				onChange: (value) => setAttributes({ direction: value }),
			}),
			createElement(RangeControl, {
				label: __('Gap (px)'),
				value: attributes.gap != null ? attributes.gap : 16,
				onChange: (value) => setAttributes({ gap: value ?? 16 }),
				min: 0,
				max: 120,
				step: 4,
			}),
			createElement(
				'div',
				{ className: 'pb-layout-subheading' },
				__('Mobile')
			),
			createElement(SelectControl, {
				label: __('Mobile Alignment'),
				value: attributes.mobileAlignment || '',
				options: [{ value: '', label: __('Same as desktop') }].concat(
					ALIGNMENT_OPTIONS
				),
				onChange: (value) => setAttributes({ mobileAlignment: value }),
			}),
			createElement(SelectControl, {
				label: __('Mobile Direction'),
				value: attributes.mobileDirection || '',
				options: MOBILE_DIRECTION_OPTIONS,
				onChange: (value) => setAttributes({ mobileDirection: value }),
			}),
			createElement(RangeControl, {
				label: __('Mobile Gap (px)'),
				value:
					attributes.mobileGap != null ? attributes.mobileGap : attributes.gap,
				onChange: (value) => setAttributes({ mobileGap: value }),
				min: 0,
				max: 120,
				step: 4,
			})
		),
	];
}
