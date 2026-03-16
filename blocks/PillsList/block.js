/**
 * Pills List Block for Gutenberg Editor
 *
 * @package PureBlocks
 */

import { registerBlockType } from '@wordpress/blocks';
import { InspectorControls, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import {
	BaseControl,
	Button,
	ColorPicker,
	PanelBody,
	RangeControl,
	TextControl,
	ToggleControl,
} from '@wordpress/components';
import { createElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

import { getLayoutStyleVars } from '../../assets/js/modules/layout';
import {
	SPACING_MARGIN_ATTRIBUTES,
	getSpacingStyleVars,
	renderSpacingPanels,
} from '../../assets/js/modules/spacing';

function getDefaultItem() {
	return {
		text: 'Pill text',
		iconId: 0,
		iconUrl: '',
		iconAlt: '',
	};
}

function cloneItems(items) {
	return JSON.parse(JSON.stringify(items || []));
}

function getColorValue(color) {
	if (!color) {
		return '';
	}

	if (typeof color === 'string') {
		return color;
	}

	if (typeof color === 'object' && color.rgb) {
		const { r, g, b, a } = color.rgb;
		if (a != null && a < 1) {
			return `rgba(${r}, ${g}, ${b}, ${a})`;
		}

		return `rgb(${r}, ${g}, ${b})`;
	}

	if (typeof color === 'object' && color.hex) {
		return color.hex;
	}

	return '';
}

function getBlockStyle(attributes) {
	return {
		...getSpacingStyleVars(attributes, {
			includePadding: false,
			includeMargin: true,
			marginTopVar: '--pb-pills-list-margin-top',
			marginBottomVar: '--pb-pills-list-margin-bottom',
			marginTopMobileVar: '--pb-pills-list-margin-top-mobile',
			marginBottomMobileVar: '--pb-pills-list-margin-bottom-mobile',
		}),
		...getLayoutStyleVars(attributes, {
			gapVar: '--pb-pills-list-gap',
			mobileGapVar: '--pb-pills-list-gap-mobile',
			defaultGap: 8,
		}),
		'--pb-pills-list-item-bg': attributes.itemBackgroundColor || '#ffffff',
		'--pb-pills-list-item-border': attributes.itemBorderColor || 'transparent',
	};
}

function getResolvedIcon(item, attributes) {
	if (attributes.useSharedIcon) {
		return {
			url: attributes.sharedIconUrl || '',
			alt: attributes.sharedIconAlt || '',
		};
	}

	return {
		url: item.iconUrl || '',
		alt: item.iconAlt || '',
	};
}

registerBlockType('pure-blocks/pills-list', {
	title: __('PB: Pills List'),
	icon: 'editor-ul',
	category: 'pure-blocks',
	attributes: {
		anchor: {
			type: 'string',
		},
		items: {
			type: 'array',
			default: [getDefaultItem()],
		},
		gap: {
			type: 'number',
			default: 8,
		},
		mobileGap: {
			type: 'number',
			default: 8,
		},
		...SPACING_MARGIN_ATTRIBUTES,
		useSharedIcon: {
			type: 'boolean',
			default: true,
		},
		sharedIconId: {
			type: 'number',
			default: 0,
		},
		sharedIconUrl: {
			type: 'string',
			default: '',
		},
		sharedIconAlt: {
			type: 'string',
			default: '',
		},
		itemBackgroundColor: {
			type: 'string',
			default: '#ffffff',
		},
		itemBorderColor: {
			type: 'string',
			default: 'transparent',
		},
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
				createElement(RangeControl, {
					label: __('Gap (px)'),
					value: attributes.gap != null ? attributes.gap : 8,
					onChange: (value) => setAttributes({ gap: value ?? 8 }),
					min: 0,
					max: 80,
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
					onChange: (value) => setAttributes({ mobileGap: value ?? 8 }),
					min: 0,
					max: 80,
					step: 4,
				})
			),
			createElement(
				PanelBody,
				{ title: __('Style'), initialOpen: false, key: 'style' },
				createElement(
					BaseControl,
					{ label: __('Item Background Color') },
					createElement(ColorPicker, {
						color: attributes.itemBackgroundColor || '#ffffff',
						onChangeComplete: (value) =>
							setAttributes({ itemBackgroundColor: getColorValue(value) }),
						disableAlpha: false,
					})
				),
				createElement(
					BaseControl,
					{ label: __('Item Border Color') },
					createElement(ColorPicker, {
						color: attributes.itemBorderColor || 'transparent',
						onChangeComplete: (value) =>
							setAttributes({ itemBorderColor: getColorValue(value) }),
						disableAlpha: false,
					})
				)
			),
			createElement(
				PanelBody,
				{ title: __('Icon'), initialOpen: false, key: 'icon' },
				createElement(ToggleControl, {
					label: __('Use one icon for all items'),
					checked: !!attributes.useSharedIcon,
					onChange: (value) => setAttributes({ useSharedIcon: value }),
				}),
				attributes.useSharedIcon
					? createElement(
							BaseControl,
							{ label: __('Shared Icon') },
							createElement(
								'div',
								{ className: 'pb-pills-list-editor__media' },
								attributes.sharedIconUrl
									? createElement('img', {
											src: attributes.sharedIconUrl,
											alt: '',
											className: 'pb-pills-list-editor__media-preview',
									  })
									: null,
								createElement(
									MediaUploadCheck,
									{},
									createElement(MediaUpload, {
										onSelect: (media) =>
											setAttributes({
												sharedIconId: media?.id || 0,
												sharedIconUrl: media?.url || '',
												sharedIconAlt: media?.alt || media?.title || '',
											}),
										allowedTypes: ['image'],
										multiple: false,
										value: attributes.sharedIconId || 0,
										render: (mediaProps) =>
											createElement(
												Button,
												{
													onClick: mediaProps.open,
													variant: 'secondary',
												},
												attributes.sharedIconUrl
													? __('Replace image')
													: __('Select image')
											),
									})
								),
								attributes.sharedIconUrl
									? createElement(
											Button,
											{
												onClick: () =>
													setAttributes({
														sharedIconId: 0,
														sharedIconUrl: '',
														sharedIconAlt: '',
													}),
												variant: 'tertiary',
												isDestructive: true,
											},
											__('Remove image')
									  )
									: null
							)
					  )
					: null
			),
		]
			.concat(
				renderSpacingPanels({
					attributes,
					setAttributes,
					supportsPadding: false,
					supportsMargin: true,
				})
			)
			.concat([
				createElement(
					PanelBody,
					{ title: __('Items'), initialOpen: true, key: 'items' },
					items.map((item, index) =>
						createElement(
							'div',
							{ key: index, className: 'pb-pills-list-editor__item-settings' },
							createElement('h3', {}, __('Item') + ' ' + (index + 1)),
							!attributes.useSharedIcon
								? createElement(
										BaseControl,
										{ label: __('Icon') },
										createElement(
											'div',
											{ className: 'pb-pills-list-editor__media' },
											item.iconUrl
												? createElement('img', {
														src: item.iconUrl,
														alt: '',
														className: 'pb-pills-list-editor__media-preview',
												  })
												: null,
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
															Button,
															{
																onClick: mediaProps.open,
																variant: 'secondary',
															},
															item.iconUrl
																? __('Replace image')
																: __('Select image')
														),
												})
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
										)
								  )
								: null,
							createElement(TextControl, {
								label: __('Text'),
								value: item.text || '',
								onChange: (value) => updateItem(index, 'text', value),
							}),
							createElement(
								Button,
								{
									onClick: () => removeItem(index),
									isDestructive: true,
									isSmall: true,
								},
								__('Remove item')
							)
						)
					),
					createElement(
						Button,
						{
							onClick: addItem,
							isPrimary: true,
						},
						__('Add Item')
					)
				),
			]);

		const preview = createElement(
			'div',
			{ className: 'pb-pills-list__items' },
			items.map((item, index) => {
				const icon = getResolvedIcon(item, attributes);

				return createElement(
					'div',
					{ key: index, className: 'pb-pills-list__item' },
					icon.url
						? createElement('img', {
								src: icon.url,
								alt: icon.alt || '',
								className: 'pb-pills-list__icon',
						  })
						: null,
					createElement(
						'span',
						{ className: 'pb-pills-list__text' },
						item.text || __('Pill text')
					)
				);
			})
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
					className: 'pb-pills-list',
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
