/**
 * Numbered Cards Block for Gutenberg Editor
 *
 * @package PureBlocks
 */

import { registerBlockType } from '@wordpress/blocks';
import { InspectorControls, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import {
	BaseControl,
	Button,
	PanelBody,
	RadioControl,
	RangeControl,
	TextControl,
	TextareaControl,
} from '@wordpress/components';
import { createElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

import { SPACING_ATTRIBUTES, getSpacingStyleVars, renderSpacingPanels } from '../../assets/js/modules/spacing';

const LAYOUT_OPTIONS = [
	{ value: 'stack', label: __('Stack') },
	{ value: 'grid', label: __('2 per row') },
];

const NUMBERING_MODE_OPTIONS = [
	{ value: 'auto', label: __('Auto') },
	{ value: 'manual', label: __('Manual') },
];

const NUMBER_COLOR_OPTIONS = [
	{ value: 'default', label: __('Default') },
	{ value: 'blue', label: __('Blue') },
];

function getDefaultItem() {
	return {
		title: 'Card title',
		text: '',
		number: '01',
		iconId: 0,
		iconUrl: '',
		iconAlt: '',
	};
}

function cloneItems(items) {
	return JSON.parse(JSON.stringify(items || []));
}

function formatNumber(value) {
	const number = parseInt(value, 10);
	if (Number.isNaN(number)) {
		return '';
	}

	return String(number).padStart(2, '0');
}

function getNumberedCardsClassNames(attributes) {
	const classNames = ['pb-numbered-cards'];

	if ((attributes.layout || 'stack') === 'grid') {
		classNames.push('pb-numbered-cards--grid');
	}

	return classNames.join(' ');
}

function getBlockStyle(attributes) {
	return getSpacingStyleVars(attributes, {
		includePadding: true,
		includeMargin: false,
		topVar: '--pb-numbered-cards-padding-top',
		bottomVar: '--pb-numbered-cards-padding-bottom',
		topMobileVar: '--pb-numbered-cards-padding-top-mobile',
		bottomMobileVar: '--pb-numbered-cards-padding-bottom-mobile',
	});
}

function getContainerStyle(attributes) {
	const style = {
		'--pb-numbered-cards-gap': `${attributes.gap != null ? attributes.gap : 16}px`,
	};

	if (attributes.mobileGap != null) {
		style['--pb-numbered-cards-mobile-gap'] = `${attributes.mobileGap}px`;
	}

	return style;
}

function getNumberValue(item, index, attributes) {
	if ((attributes.numberingMode || 'auto') === 'manual') {
		return item.number || '';
	}

	return formatNumber((attributes.numberStart || 1) + index);
}

registerBlockType('pure-blocks/numbered-cards', {
	title: __('PB: Numbered Cards'),
	icon: 'editor-ol',
	category: 'pure-blocks',
	attributes: {
		anchor: {
			type: 'string',
		},
		items: {
			type: 'array',
			default: [getDefaultItem()],
		},
		layout: {
			type: 'string',
			default: 'stack',
		},
		numberingMode: {
			type: 'string',
			default: 'auto',
		},
		numberStart: {
			type: 'number',
			default: 1,
		},
		numberColor: {
			type: 'string',
			default: 'default',
		},
		gap: {
			type: 'number',
			default: 16,
		},
		mobileGap: {
			type: 'number',
			default: null,
		},
		...SPACING_ATTRIBUTES,
	},

	edit: function ({ attributes, setAttributes }) {
		const items =
			attributes.items && attributes.items.length
				? attributes.items
				: [getDefaultItem()];

		if (items !== attributes.items) {
			setAttributes({ items });
		}

		function updateItems(nextItems) {
			setAttributes({ items: nextItems });
		}

		function addItem() {
			const nextItems = cloneItems(items);
			nextItems.push(getDefaultItem());
			updateItems(nextItems);
		}

		function removeItem(index) {
			const nextItems = cloneItems(items);
			nextItems.splice(index, 1);
			updateItems(nextItems.length ? nextItems : [getDefaultItem()]);
		}

		function updateItem(index, field, value) {
			const nextItems = cloneItems(items);
			if (!nextItems[index]) {
				return;
			}

			nextItems[index][field] = value;
			updateItems(nextItems);
		}

		function patchItem(index, patch) {
			const nextItems = cloneItems(items);
			if (!nextItems[index]) {
				return;
			}

			nextItems[index] = {
				...nextItems[index],
				...patch,
			};

			updateItems(nextItems);
		}

		const inspectorPanels = [
			createElement(
				PanelBody,
				{ title: __('Layout'), initialOpen: true, key: 'layout' },
				createElement(RadioControl, {
					label: __('Cards Layout'),
					selected: attributes.layout || 'stack',
					options: LAYOUT_OPTIONS,
					onChange: (value) => setAttributes({ layout: value }),
				}),
				createElement(RangeControl, {
					label: __('Gap (px)'),
					value: attributes.gap != null ? attributes.gap : 16,
					onChange: (value) => setAttributes({ gap: value ?? 16 }),
					min: 0,
					max: 120,
					step: 4,
				}),
				createElement(RangeControl, {
					label: __('Mobile Gap (px)'),
					value:
						attributes.mobileGap != null
							? attributes.mobileGap
							: attributes.gap,
					onChange: (value) => setAttributes({ mobileGap: value }),
					min: 0,
					max: 120,
					step: 4,
				})
			),
			createElement(
				PanelBody,
				{ title: __('Numbering'), initialOpen: false, key: 'numbering' },
				createElement(RadioControl, {
					label: __('Numbering Mode'),
					selected: attributes.numberingMode || 'auto',
					options: NUMBERING_MODE_OPTIONS,
					onChange: (value) => setAttributes({ numberingMode: value }),
				}),
				(attributes.numberingMode || 'auto') === 'auto'
					? createElement(RangeControl, {
							label: __('Start Number'),
							value: attributes.numberStart || 1,
							onChange: (value) =>
								setAttributes({ numberStart: value ?? 1 }),
							min: 1,
							max: 99,
							step: 1,
					  })
					: null,
				createElement(RadioControl, {
					label: __('Number Color'),
					selected: attributes.numberColor || 'default',
					options: NUMBER_COLOR_OPTIONS,
					onChange: (value) => setAttributes({ numberColor: value }),
				})
			),
		]
			.concat(renderSpacingPanels({
				attributes,
				setAttributes,
				supportsPadding: true,
				supportsMargin: false,
			}))
			.concat([
				createElement(
					PanelBody,
					{ title: __('Cards'), initialOpen: true, key: 'cards' },
					items.map((item, index) =>
						createElement(
							'div',
							{ key: index, className: 'button-settings' },
							createElement('h3', {}, __('Card') + ' ' + (index + 1)),
							(attributes.numberingMode || 'auto') === 'manual'
								? createElement(TextControl, {
										label: __('Number'),
										value: item.number || '',
										onChange: (value) =>
											updateItem(index, 'number', value),
								  })
								: null,
							createElement(TextControl, {
								label: __('Title'),
								value: item.title || '',
								onChange: (value) => updateItem(index, 'title', value),
							}),
							createElement(TextareaControl, {
								label: __('Text'),
								value: item.text || '',
								onChange: (value) => updateItem(index, 'text', value),
							}),
							createElement(
								BaseControl,
								{ label: __('Heading Icon') },
								createElement(
									'div',
									{ className: 'pb-buttons-block__media-control' },
									createElement(
										MediaUploadCheck,
										{},
										createElement(MediaUpload, {
											onSelect: (media) =>
												patchItem(index, {
													iconId: media?.id || 0,
													iconUrl: media?.url || '',
													iconAlt: media?.alt || media?.title || '',
												}),
											allowedTypes: ['image'],
											multiple: false,
											value: item.iconId || 0,
											render: (mediaProps) =>
												createElement(
													'div',
													{},
													item.iconUrl
														? createElement('img', {
																src: item.iconUrl,
																alt: '',
																className: 'pb-buttons-block__media-preview',
														  })
														: null,
													createElement(
														Button,
														{
															onClick: mediaProps.open,
															variant: 'secondary',
														},
														item.iconUrl
															? __('Replace image')
															: __('Select image')
													),
													item.iconUrl
														? createElement(
																Button,
																{
																	onClick: () =>
																		patchItem(index, {
																			iconId: 0,
																			iconUrl: '',
																			iconAlt: '',
																		}),
																	variant: 'tertiary',
																	isDestructive: true,
																},
																__('Remove image')
														  )
														: null
												),
										})
									),
								)
							),
							createElement(
								Button,
								{
									onClick: () => removeItem(index),
									isDestructive: true,
									isSmall: true,
								},
								__('Remove card')
							)
						)
					),
					createElement(
						Button,
						{
							onClick: addItem,
							isPrimary: true,
						},
						__('Add Card')
					)
				),
			]);

		const preview = createElement(
			'div',
			{
				className: getNumberedCardsClassNames(attributes),
				style: getContainerStyle(attributes),
			},
			items.map((item, index) =>
				createElement(
					'div',
					{ key: index, className: 'pb-numbered-card' },
					createElement(
						'div',
						{
							className:
								'pb-numbered-card__number' +
								((attributes.numberColor || 'default') === 'blue'
									? ' pb-numbered-card__number--blue'
									: ''),
						},
						getNumberValue(item, index, attributes)
					),
					createElement(
						'div',
						{ className: 'pb-numbered-card__heading' },
						createElement(
							'div',
							{ className: 'pb-numbered-card__title' },
							item.title || __('Card title')
						),
						item.iconUrl
							? createElement('img', {
									src: item.iconUrl,
									alt: item.iconAlt || '',
									className: 'pb-numbered-card__heading-icon',
							  })
							: null
					),
					item.text
						? createElement(
								'div',
								{ className: 'pb-numbered-card__text' },
								item.text
						  )
						: null
				)
			)
		);

		return [
			createElement(
				InspectorControls,
				{ key: 'inspector' },
				inspectorPanels
			),
			createElement(
				'div',
				{
					className: 'pb-numbered-cards-block',
					style: getBlockStyle(attributes),
					id: attributes.anchor || undefined,
				},
				preview
			),
		];
	},

	save: function () {
		return null;
	},
});
