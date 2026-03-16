import { registerBlockType } from '@wordpress/blocks';
import { InspectorControls, InnerBlocks, useBlockProps } from '@wordpress/block-editor';
import { BaseControl, ColorPicker, PanelBody } from '@wordpress/components';
import { createElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

import {
	SPACING_MARGIN_ATTRIBUTES,
	getSpacingStyleVars,
	renderSpacingPanels,
} from '../../assets/js/modules/spacing';

const TEMPLATE = [
	['pure-blocks/split-section-column'],
	['pure-blocks/split-section-column'],
];

function getBlockStyle(attributes) {
	return {
		...getSpacingStyleVars(attributes, {
			includePadding: false,
			includeMargin: true,
			marginTopVar: '--pb-split-section-margin-top',
			marginBottomVar: '--pb-split-section-margin-bottom',
			marginTopMobileVar: '--pb-split-section-margin-top-mobile',
			marginBottomMobileVar: '--pb-split-section-margin-bottom-mobile',
		}),
		'--pb-split-section-left-bg': attributes.leftBackgroundColor || '#fafaf8',
		'--pb-split-section-right-bg': attributes.rightBackgroundColor || '#eef8df',
	};
}

registerBlockType('pure-blocks/split-section', {
	title: __('PB: Split Section'),
	icon: 'columns',
	category: 'pure-blocks',
	attributes: {
		anchor: {
			type: 'string',
		},
		leftBackgroundColor: {
			type: 'string',
			default: '#fafaf8',
		},
		rightBackgroundColor: {
			type: 'string',
			default: '#eef8df',
		},
		...SPACING_MARGIN_ATTRIBUTES,
	},

	edit: function ({ attributes, setAttributes }) {
		const blockProps = useBlockProps({
			className: 'pb-split-section pb-split-section-editor',
			style: getBlockStyle(attributes),
			id: attributes.anchor || undefined,
		});

		return [
			createElement(
				InspectorControls,
				{ key: 'inspector' },
				createElement(
					PanelBody,
					{ title: __('Columns'), initialOpen: true },
					createElement(
						BaseControl,
						{ label: __('Left background color') },
						createElement(ColorPicker, {
							color: attributes.leftBackgroundColor || '#fafaf8',
							onChangeComplete: (value) =>
								setAttributes({
									leftBackgroundColor:
										value?.rgb?.a != null && value.rgb.a < 1
											? `rgba(${value.rgb.r}, ${value.rgb.g}, ${value.rgb.b}, ${value.rgb.a})`
											: value?.hex || '#fafaf8',
								}),
							disableAlpha: false,
						})
					),
					createElement(
						BaseControl,
						{ label: __('Right background color') },
						createElement(ColorPicker, {
							color: attributes.rightBackgroundColor || '#eef8df',
							onChangeComplete: (value) =>
								setAttributes({
									rightBackgroundColor:
										value?.rgb?.a != null && value.rgb.a < 1
											? `rgba(${value.rgb.r}, ${value.rgb.g}, ${value.rgb.b}, ${value.rgb.a})`
											: value?.hex || '#eef8df',
								}),
							disableAlpha: false,
						})
					)
				),
				...renderSpacingPanels({
					attributes,
					setAttributes,
					supportsPadding: false,
					supportsMargin: true,
				})
			),
			createElement(
				'section',
				blockProps,
				createElement(
					'div',
					{ className: 'container pb-split-section__grid' },
					createElement(InnerBlocks, {
						allowedBlocks: ['pure-blocks/split-section-column'],
						template: TEMPLATE,
						templateLock: 'all',
						orientation: 'horizontal',
					})
				)
			),
		];
	},

	save: function () {
		return null;
	},
});
