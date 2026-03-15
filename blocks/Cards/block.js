/**
 * Cards Block for Gutenberg Editor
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
	RadioControl,
	SelectControl,
	TextControl,
	TextareaControl,
	ToggleControl,
} from '@wordpress/components';
import { createElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

import {
	SPACING_MARGIN_ATTRIBUTES,
	getSpacingStyleVars,
	renderSpacingPanels,
} from '../../modules/spacing';
import { getLayoutStyleVars } from '../../modules/layout';
import { BUTTON_STYLE_OPTIONS, getButtonRelValue, sanitizeButtonTextHtml } from '../../modules/buttons';

const ALIGN_OPTIONS = [
	{ value: 'left', label: __('Left') },
	{ value: 'center', label: __('Center') },
];

const COLUMN_OPTIONS = [
	{ value: 1, label: __('1') },
	{ value: 2, label: __('2') },
	{ value: 3, label: __('3') },
];

const TYPE_OPTIONS = [
	{ value: 'default', label: __('Default') },
	{ value: 'compact', label: __('Compact') },
	{ value: 'large', label: __('Large') },
	{ value: 'custom', label: __('Custom') },
];

function getDefaultItem() {
	return {
		title: 'Card title',
		text: 'Card text',
		wideIcons: false,
		icons: [],
		buttonTextHtml: '',
		buttonUrl: '',
		buttonStyle: 'btn',
		buttonArrow: false,
		buttonNewTab: false,
		buttonNoFollow: false,
		buttonSponsored: false,
		buttonNoOpener: true,
		buttonNoReferrer: false,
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
			marginTopVar: '--pb-cards-margin-top',
			marginBottomVar: '--pb-cards-margin-bottom',
			marginTopMobileVar: '--pb-cards-margin-top-mobile',
			marginBottomMobileVar: '--pb-cards-margin-bottom-mobile',
		}),
		...getLayoutStyleVars(attributes, {
			gapVar: '--pb-cards-gap',
			mobileGapVar: '--pb-cards-gap-mobile',
			defaultGap: 20,
		}),
		'--pb-cards-columns': attributes.columns || 3,
		'--pb-card-icon-size': `${attributes.iconSize || 48}px`,
		'--pb-card-icon-gap': `${attributes.iconGap || 32}px`,
		'--pb-card-icon-margin-bottom': `${attributes.iconMarginBottom || 32}px`,
		'--pb-card-title-color': attributes.titleColor || '#393D4F',
		'--pb-card-title-size': `${attributes.titleFontSize || 18}px`,
		'--pb-card-title-size-mobile': `${attributes.titleFontSizeMobile || 16}px`,
		'--pb-card-title-line-height': attributes.titleLineHeight || 1.56,
		'--pb-card-title-margin-bottom': `${attributes.titleMarginBottom || 24}px`,
		'--pb-card-text-color': attributes.textColor || '#5F5B54',
		'--pb-card-text-size': `${attributes.textFontSize || 16}px`,
		'--pb-card-text-size-mobile': `${attributes.textFontSizeMobile || 15}px`,
		'--pb-card-text-line-height': attributes.textLineHeight || 1.5,
		'--pb-card-text-margin-bottom': `${attributes.textMarginBottom || 0}px`,
		'--pb-card-custom-padding-vertical': `${attributes.customPaddingVertical || 40}px`,
		'--pb-card-custom-padding-horizontal': `${attributes.customPaddingHorizontal || 40}px`,
		'--pb-card-custom-padding-vertical-mobile': `${attributes.customPaddingVerticalMobile || 20}px`,
		'--pb-card-custom-padding-horizontal-mobile': `${attributes.customPaddingHorizontalMobile || 20}px`,
	};
}

function getWrapperClassNames(attributes) {
	const classes = ['pb-cards'];

	if ((attributes.align || 'left') === 'center') {
		classes.push('pb-cards--centered');
	}

	return classes.join(' ');
}

function getCardClassNames(attributes) {
	const classes = ['pb-card'];

	switch (attributes.type || 'default') {
		case 'compact':
			classes.push('pb-card--compact');
			break;
		case 'large':
			classes.push('pb-card--large');
			break;
		case 'custom':
			classes.push('pb-card--custom');
			break;
	}

	return classes.join(' ');
}

function renderCardButtonPreview(item, index) {
	if (!item.buttonTextHtml) {
		return null;
	}

	const className =
		(item.buttonStyle || 'btn') + (item.buttonArrow ? ' btn-arrow' : '');

	const linkProps = {
		key: `button-${index}`,
		className,
		href: item.buttonUrl || '#',
		onClick: (event) => event.preventDefault(),
	};

	if (item.buttonNewTab) {
		linkProps.target = '_blank';
	}

	const rel = getButtonRelValue({
		openInNewTab: item.buttonNewTab,
		relNoFollow: item.buttonNoFollow,
		relSponsored: item.buttonSponsored,
		relNoOpener: item.buttonNoOpener,
		relNoReferrer: item.buttonNoReferrer,
	});

	if (rel) {
		linkProps.rel = rel;
	}

	return createElement(
		'a',
		linkProps,
		createElement('span', {
			className: 'pb-card__button-text',
			dangerouslySetInnerHTML: {
				__html: sanitizeButtonTextHtml(item.buttonTextHtml),
			},
		})
	);
}

registerBlockType('pure-blocks/cards', {
	title: __('PB: Cards'),
	icon: 'screenoptions',
	category: 'widgets',
	attributes: {
		anchor: {
			type: 'string',
		},
		items: {
			type: 'array',
			default: [getDefaultItem()],
		},
		align: {
			type: 'string',
			default: 'left',
		},
		columns: {
			type: 'number',
			default: 3,
		},
		gap: {
			type: 'number',
			default: 20,
		},
		mobileGap: {
			type: 'number',
			default: 20,
		},
		type: {
			type: 'string',
			default: 'default',
		},
		customPaddingVertical: {
			type: 'number',
			default: 40,
		},
		customPaddingHorizontal: {
			type: 'number',
			default: 40,
		},
		customPaddingVerticalMobile: {
			type: 'number',
			default: 20,
		},
		customPaddingHorizontalMobile: {
			type: 'number',
			default: 20,
		},
		showIcons: {
			type: 'boolean',
			default: true,
		},
		iconSize: {
			type: 'number',
			default: 48,
		},
		iconGap: {
			type: 'number',
			default: 32,
		},
		iconMarginBottom: {
			type: 'number',
			default: 32,
		},
		titleColor: {
			type: 'string',
			default: '#393D4F',
		},
		titleFontSize: {
			type: 'number',
			default: 18,
		},
		titleFontSizeMobile: {
			type: 'number',
			default: 16,
		},
		titleLineHeight: {
			type: 'number',
			default: 1.56,
		},
		titleMarginBottom: {
			type: 'number',
			default: 24,
		},
		textColor: {
			type: 'string',
			default: '#5F5B54',
		},
		textFontSize: {
			type: 'number',
			default: 16,
		},
		textFontSizeMobile: {
			type: 'number',
			default: 15,
		},
		textLineHeight: {
			type: 'number',
			default: 1.5,
		},
		textMarginBottom: {
			type: 'number',
			default: 0,
		},
		showButtons: {
			type: 'boolean',
			default: false,
		},
		...SPACING_MARGIN_ATTRIBUTES,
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

		function addIcon(index) {
			const nextItems = cloneItems(items);
			const currentIcons = nextItems[index]?.icons || [];
			if (currentIcons.length >= 3) {
				return;
			}
			nextItems[index].icons = currentIcons.concat([
				{ id: 0, url: '', alt: '' },
			]);
			updateItems(nextItems);
		}

		function patchIcon(itemIndex, iconIndex, patch) {
			const nextItems = cloneItems(items);
			if (!nextItems[itemIndex]?.icons?.[iconIndex]) {
				return;
			}
			nextItems[itemIndex].icons[iconIndex] = {
				...nextItems[itemIndex].icons[iconIndex],
				...patch,
			};
			updateItems(nextItems);
		}

		function removeIcon(itemIndex, iconIndex) {
			const nextItems = cloneItems(items);
			nextItems[itemIndex].icons.splice(iconIndex, 1);
			updateItems(nextItems);
		}

		const inspectorPanels = [
			createElement(
				PanelBody,
				{ title: __('Layout'), initialOpen: true, key: 'layout' },
				createElement(RadioControl, {
					label: __('Content Alignment'),
					selected: attributes.align || 'left',
					options: ALIGN_OPTIONS,
					onChange: (value) => setAttributes({ align: value }),
				}),
				createElement(SelectControl, {
					label: __('Cards Per Row'),
					value: attributes.columns || 3,
					options: COLUMN_OPTIONS,
					onChange: (value) => setAttributes({ columns: parseInt(value, 10) || 3 }),
				}),
				createElement(RangeControl, {
					label: __('Gap (px)'),
					value: attributes.gap != null ? attributes.gap : 20,
					onChange: (value) => setAttributes({ gap: value ?? 20 }),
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
					onChange: (value) => setAttributes({ mobileGap: value ?? 20 }),
					min: 0,
					max: 80,
					step: 4,
				})
			),
			createElement(
				PanelBody,
				{ title: __('Card'), initialOpen: false, key: 'card' },
				createElement(SelectControl, {
					label: __('Type'),
					value: attributes.type || 'default',
					options: TYPE_OPTIONS,
					onChange: (value) => setAttributes({ type: value }),
				}),
				(attributes.type || 'default') === 'custom'
					? [
							createElement(RangeControl, {
								key: 'pad-v',
								label: __('Padding Vertical (px)'),
								value: attributes.customPaddingVertical || 40,
								onChange: (value) =>
									setAttributes({ customPaddingVertical: value ?? 40 }),
								min: 0,
								max: 160,
								step: 4,
							}),
							createElement(RangeControl, {
								key: 'pad-h',
								label: __('Padding Horizontal (px)'),
								value: attributes.customPaddingHorizontal || 40,
								onChange: (value) =>
									setAttributes({ customPaddingHorizontal: value ?? 40 }),
								min: 0,
								max: 160,
								step: 4,
							}),
							createElement(
								'div',
								{ key: 'card-mobile', className: 'pb-layout-subheading' },
								__('Mobile')
							),
							createElement(RangeControl, {
								key: 'pad-v-mobile',
								label: __('Padding Vertical (px)'),
								value: attributes.customPaddingVerticalMobile || 20,
								onChange: (value) =>
									setAttributes({ customPaddingVerticalMobile: value ?? 20 }),
								min: 0,
								max: 160,
								step: 4,
							}),
							createElement(RangeControl, {
								key: 'pad-h-mobile',
								label: __('Padding Horizontal (px)'),
								value: attributes.customPaddingHorizontalMobile || 20,
								onChange: (value) =>
									setAttributes({ customPaddingHorizontalMobile: value ?? 20 }),
								min: 0,
								max: 160,
								step: 4,
							}),
					  ]
					: null
			),
			createElement(
				PanelBody,
				{ title: __('Title'), initialOpen: false, key: 'title' },
				createElement(
					BaseControl,
					{ label: __('Color') },
					createElement(ColorPicker, {
						color: attributes.titleColor || '#393D4F',
						onChangeComplete: (value) =>
							setAttributes({ titleColor: getColorValue(value) }),
						disableAlpha: false,
					})
				),
				createElement(RangeControl, {
					label: __('Font Size (px)'),
					value: attributes.titleFontSize || 18,
					onChange: (value) => setAttributes({ titleFontSize: value ?? 18 }),
					min: 12,
					max: 48,
					step: 1,
				}),
				createElement(RangeControl, {
					label: __('Line Height'),
					value: attributes.titleLineHeight || 1.56,
					onChange: (value) => setAttributes({ titleLineHeight: value ?? 1.56 }),
					min: 1,
					max: 2,
					step: 0.05,
				}),
				createElement(RangeControl, {
					label: __('Margin Bottom (px)'),
					value: attributes.titleMarginBottom || 24,
					onChange: (value) => setAttributes({ titleMarginBottom: value ?? 24 }),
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
					label: __('Font Size (px)'),
					value: attributes.titleFontSizeMobile || 16,
					onChange: (value) =>
						setAttributes({ titleFontSizeMobile: value ?? 16 }),
					min: 12,
					max: 40,
					step: 1,
				})
			),
			createElement(
				PanelBody,
				{ title: __('Text'), initialOpen: false, key: 'text' },
				createElement(
					BaseControl,
					{ label: __('Color') },
					createElement(ColorPicker, {
						color: attributes.textColor || '#5F5B54',
						onChangeComplete: (value) =>
							setAttributes({ textColor: getColorValue(value) }),
						disableAlpha: false,
					})
				),
				createElement(RangeControl, {
					label: __('Font Size (px)'),
					value: attributes.textFontSize || 16,
					onChange: (value) => setAttributes({ textFontSize: value ?? 16 }),
					min: 12,
					max: 32,
					step: 1,
				}),
				createElement(RangeControl, {
					label: __('Line Height'),
					value: attributes.textLineHeight || 1.5,
					onChange: (value) => setAttributes({ textLineHeight: value ?? 1.5 }),
					min: 1,
					max: 2,
					step: 0.05,
				}),
				createElement(RangeControl, {
					label: __('Margin Bottom (px)'),
					value: attributes.textMarginBottom || 0,
					onChange: (value) => setAttributes({ textMarginBottom: value ?? 0 }),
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
					label: __('Font Size (px)'),
					value: attributes.textFontSizeMobile || 15,
					onChange: (value) =>
						setAttributes({ textFontSizeMobile: value ?? 15 }),
					min: 12,
					max: 30,
					step: 1,
				})
			),
			createElement(
				PanelBody,
				{ title: __('Icons'), initialOpen: false, key: 'icons' },
				createElement(ToggleControl, {
					label: __('Show icons'),
					checked: !!attributes.showIcons,
					onChange: (value) => setAttributes({ showIcons: value }),
				}),
				attributes.showIcons
					? [
							createElement(RangeControl, {
								key: 'icon-size',
								label: __('Icon Size (px)'),
								value: attributes.iconSize || 48,
								onChange: (value) => setAttributes({ iconSize: value ?? 48 }),
								min: 20,
								max: 120,
								step: 2,
							}),
							createElement(RangeControl, {
								key: 'icon-gap',
								label: __('Icon Gap (px)'),
								value: attributes.iconGap || 32,
								onChange: (value) => setAttributes({ iconGap: value ?? 32 }),
								min: 0,
								max: 80,
								step: 4,
							}),
							createElement(RangeControl, {
								key: 'icon-margin',
								label: __('Icon Margin Bottom (px)'),
								value: attributes.iconMarginBottom || 32,
								onChange: (value) =>
									setAttributes({ iconMarginBottom: value ?? 32 }),
								min: 0,
								max: 80,
								step: 4,
							}),
					  ]
					: null
			),
			createElement(
				PanelBody,
				{ title: __('Buttons'), initialOpen: false, key: 'buttons' },
				createElement(ToggleControl, {
					label: __('Show button'),
					checked: !!attributes.showButtons,
					onChange: (value) => setAttributes({ showButtons: value }),
				})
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
							{ key: index, className: 'pb-cards-editor__item-settings' },
							createElement('h3', {}, __('Card') + ' ' + (index + 1)),
							createElement(TextControl, {
								label: __('Title'),
								value: item.title || '',
								onChange: (value) => updateItem(index, 'title', value),
							}),
							createElement(TextareaControl, {
								label: __('Text'),
								rows: 3,
								value: item.text || '',
								onChange: (value) => updateItem(index, 'text', value),
							}),
							attributes.showIcons
								? createElement(
										'div',
										{},
										createElement(ToggleControl, {
											label: __('Wide icons'),
											checked: !!item.wideIcons,
											onChange: (value) => updateItem(index, 'wideIcons', value),
										}),
										createElement(
											BaseControl,
											{ label: __('Icons') },
											createElement(
												'div',
												{ className: 'pb-cards-editor__icons-list' },
												(item.icons || []).map((icon, iconIndex) =>
													createElement(
														'div',
														{
															key: iconIndex,
															className: 'pb-cards-editor__icon-item',
														},
														icon.url
															? createElement('img', {
																	src: icon.url,
																	alt: '',
																	className:
																		'pb-cards-editor__icon-preview',
															  })
															: null,
														createElement(
															MediaUploadCheck,
															{},
															createElement(MediaUpload, {
																onSelect: (media) =>
																	patchIcon(index, iconIndex, {
																		id: media?.id || 0,
																		url: media?.url || '',
																		alt: media?.alt || media?.title || '',
																	}),
																allowedTypes: ['image'],
																multiple: false,
																value: icon.id || 0,
																render: (mediaProps) =>
																	createElement(
																		Button,
																		{
																			onClick: mediaProps.open,
																			variant: 'secondary',
																		},
																		icon.url
																			? __('Replace image')
																			: __('Select image')
																	),
															})
														),
														createElement(
															Button,
															{
																onClick: () => removeIcon(index, iconIndex),
																variant: 'tertiary',
																isDestructive: true,
															},
															__('Remove image')
														)
													)
												),
												(item.icons || []).length < 3
													? createElement(
															Button,
															{
																onClick: () => addIcon(index),
																variant: 'secondary',
															},
															__('Add icon')
													  )
													: null
											)
										)
								  )
								: null,
							attributes.showButtons
								? createElement(
										'details',
										{ className: 'pb-cards-editor__button-settings' },
										createElement('summary', {}, __('Button')),
										createElement(TextControl, {
											label: __('Text HTML'),
											help: __('Allowed tags: <br>, <span>, <i>, <em>, <strong>'),
											value: item.buttonTextHtml || '',
											onChange: (value) =>
												updateItem(index, 'buttonTextHtml', value),
										}),
										createElement(TextControl, {
											label: __('URL'),
											value: item.buttonUrl || '',
											onChange: (value) => updateItem(index, 'buttonUrl', value),
										}),
										createElement(SelectControl, {
											label: __('Style'),
											value: item.buttonStyle || 'btn',
											options: BUTTON_STYLE_OPTIONS,
											onChange: (value) =>
												updateItem(index, 'buttonStyle', value),
										}),
										createElement(ToggleControl, {
											label: __('Show arrow'),
											checked: !!item.buttonArrow,
											onChange: (value) =>
												updateItem(index, 'buttonArrow', value),
										}),
										createElement(ToggleControl, {
											label: __('Open in new tab'),
											checked: !!item.buttonNewTab,
											onChange: (value) =>
												updateItem(index, 'buttonNewTab', value),
										}),
										createElement(ToggleControl, {
											label: __('Add rel="nofollow"'),
											checked: !!item.buttonNoFollow,
											onChange: (value) =>
												updateItem(index, 'buttonNoFollow', value),
										}),
										createElement(ToggleControl, {
											label: __('Add rel="sponsored"'),
											checked: !!item.buttonSponsored,
											onChange: (value) =>
												updateItem(index, 'buttonSponsored', value),
										}),
										createElement(ToggleControl, {
											label: __('Add rel="noopener"'),
											checked: !!item.buttonNoOpener,
											onChange: (value) =>
												updateItem(index, 'buttonNoOpener', value),
										}),
										createElement(ToggleControl, {
											label: __('Add rel="noreferrer"'),
											checked: !!item.buttonNoReferrer,
											onChange: (value) =>
												updateItem(index, 'buttonNoReferrer', value),
										})
								  )
								: null,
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
			{ className: getWrapperClassNames(attributes) },
			items.map((item, index) =>
				createElement(
					'div',
					{ key: index, className: getCardClassNames(attributes) },
					attributes.showIcons && item.icons && item.icons.length
						? createElement(
								'div',
								{
									className:
										'pb-card__icons' + (item.wideIcons ? ' pb-card__icons--wide' : ''),
								},
								item.icons.map((icon, iconIndex) =>
									createElement('img', {
										key: iconIndex,
										src: icon.url,
										alt: icon.alt || '',
										className: 'pb-card__icon-image',
									})
								)
						  )
						: null,
					createElement('div', { className: 'pb-card__title' }, item.title || __('Card title')),
					item.text
						? createElement('div', { className: 'pb-card__text' }, item.text)
						: null,
					attributes.showButtons ? renderCardButtonPreview(item, index) : null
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
					className: 'pb-cards-block',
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
