/**
 * Container Block for Gutenberg Editor
 *
 * @package PureBlocks
 */

import { registerBlockType } from '@wordpress/blocks';
import {
	InspectorControls,
	InnerBlocks,
	MediaUpload,
	MediaUploadCheck,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	BaseControl,
	Button,
	ColorPicker,
	PanelBody,
	RadioControl,
	TextControl,
} from '@wordpress/components';
import { createElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

import {
	getLayoutStyleVars,
} from '../../assets/js/modules/layout';
import {
	SPACING_ATTRIBUTES,
	getSpacingStyleVars,
	renderSpacingPanels,
} from '../../assets/js/modules/spacing';

const BACKGROUND_TYPE_OPTIONS = [
	{ value: 'none', label: __('None') },
	{ value: 'color', label: __('Color') },
	{ value: 'image', label: __('Image') },
];

const WIDTH_OPTIONS = [
	{ value: 'theme', label: __('Theme Container') },
	{ value: 'full', label: __('Full Width') },
	{ value: 'custom', label: __('Custom Width') },
];

const MOBILE_WIDTH_OPTIONS = [
	{ value: 'inherit', label: __('Same as desktop') },
	{ value: 'full', label: __('Full Width') },
	{ value: 'custom', label: __('Custom Width') },
];

const HEIGHT_OPTIONS = [
	{ value: 'auto', label: __('Fit Content') },
	{ value: 'screen', label: __('Full Screen') },
	{ value: 'parent', label: __('Full Height of Parent') },
	{ value: 'custom', label: __('Custom Height') },
];

const MOBILE_HEIGHT_OPTIONS = [
	{ value: 'inherit', label: __('Same as desktop') },
	{ value: 'auto', label: __('Fit Content') },
	{ value: 'screen', label: __('Full Screen') },
	{ value: 'parent', label: __('Full Height of Parent') },
	{ value: 'custom', label: __('Custom Height') },
];

function getContainerBlockStyle(attributes) {
	const style = {
		...getSpacingStyleVars(attributes, {
			topVar: '--pb-container-padding-top',
			bottomVar: '--pb-container-padding-bottom',
			topMobileVar: '--pb-container-padding-top-mobile',
			bottomMobileVar: '--pb-container-padding-bottom-mobile',
		}),
	};

	if (attributes.backgroundType === 'color' && attributes.backgroundColor) {
		style['--pb-container-background-color'] = attributes.backgroundColor;
	}

	if (attributes.backgroundType === 'image' && attributes.backgroundImageUrl) {
		style['--pb-container-background-image'] = `url(${attributes.backgroundImageUrl})`;
	}

	if (attributes.backgroundType === 'image' && attributes.backgroundOverlayColor) {
		style['--pb-container-overlay-color'] = attributes.backgroundOverlayColor;
	}

	if (attributes.containerWidth === 'custom') {
		if (attributes.customWidth != null) {
			style['--pb-container-custom-width'] = `${attributes.customWidth}px`;
		}
	}

	if (attributes.containerWidthMobile === 'custom') {
		style['--pb-container-custom-width-mobile'] = `${attributes.customWidthMobile || 360}px`;
	}

	if (attributes.heightMode === 'custom' && attributes.customHeight != null) {
		style['--pb-container-custom-height'] = `${attributes.customHeight}px`;
	}

	if (
		attributes.mobileHeightMode === 'custom' &&
		attributes.customHeightMobile != null
	) {
		style['--pb-container-custom-height-mobile'] = `${attributes.customHeightMobile}px`;
	}

	return style;
}

function getContainerShellClassNames(attributes) {
	const classes = [
		'pb-container__shell',
		`pb-container__shell--width-${attributes.containerWidth || 'theme'}`,
	];

	if (attributes.containerWidthMobile && attributes.containerWidthMobile !== 'inherit') {
		classes.push(
			`pb-container__shell--width-mobile-${attributes.containerWidthMobile}`
		);
	}

	if ((attributes.containerWidth || 'theme') === 'theme') {
		classes.push('container');
	}

	return classes.join(' ');
}

function getContainerBlockClassNames(attributes) {
	const classNames = ['pb-container', 'pb-container-editor'];
	const heightMode = attributes.heightMode || 'auto';
	const mobileHeightMode = attributes.mobileHeightMode || 'inherit';
	const backgroundType = attributes.backgroundType || 'none';
	const hasBackgroundImage =
		backgroundType === 'image' && !!attributes.backgroundImageUrl;

	classNames.push(`pb-container--height-${heightMode}`);

	if (backgroundType === 'color' && attributes.backgroundColor) {
		classNames.push('pb-container--background-color');
	}

	if (hasBackgroundImage) {
		classNames.push('pb-container--background-image');

		if (attributes.backgroundOverlayColor) {
			classNames.push('pb-container--has-overlay');
		}
	}

	if (mobileHeightMode !== 'inherit') {
		classNames.push(`pb-container--height-mobile-${mobileHeightMode}`);
	}

	return classNames.join(' ');
}

function getContainerInnerClassNames(attributes) {
	const classNames = [
		'pb-container__inner',
		`pb-container__inner--align-${attributes.alignment || 'left'}`,
	];

	if (attributes.mobileAlignment) {
		classNames.push(
			`pb-container__inner--mobile-align-${attributes.mobileAlignment}`
		);
	}

	return classNames.join(' ');
}

function getContainerInnerStyle(attributes) {
	return getLayoutStyleVars(attributes, {
		gapVar: '--pb-container-gap',
		mobileGapVar: '--pb-container-gap-mobile',
		defaultGap: 0,
	});
}

registerBlockType('pure-blocks/container', {
	title: __('PB: Container'),
	icon: 'layout',
	category: 'pure-blocks',
	attributes: {
		anchor: {
			type: 'string',
		},
		tagName: {
			type: 'string',
			default: 'section',
		},
		backgroundType: {
			type: 'string',
			default: 'none',
		},
		backgroundColor: {
			type: 'string',
			default: '',
		},
		backgroundImageId: {
			type: 'number',
			default: 0,
		},
		backgroundImageUrl: {
			type: 'string',
			default: '',
		},
		backgroundOverlayColor: {
			type: 'string',
			default: '',
		},
		containerWidth: {
			type: 'string',
			default: 'theme',
		},
		customWidth: {
			type: 'number',
			default: null,
		},
		containerWidthMobile: {
			type: 'string',
			default: 'inherit',
		},
		customWidthMobile: {
			type: 'number',
			default: 360,
		},
		alignment: {
			type: 'string',
			default: 'left',
		},
		mobileAlignment: {
			type: 'string',
			default: '',
		},
		heightMode: {
			type: 'string',
			default: 'auto',
		},
		mobileHeightMode: {
			type: 'string',
			default: 'inherit',
		},
		customHeight: {
			type: 'number',
			default: null,
		},
		customHeightMobile: {
			type: 'number',
			default: null,
		},
		...SPACING_ATTRIBUTES,
	},

	edit: function ({ attributes, setAttributes }) {
		const blockProps = useBlockProps({
			className: getContainerBlockClassNames(attributes),
			style: getContainerBlockStyle(attributes),
			id: attributes.anchor || undefined,
		});

		const inspectorPanels = [
			createElement(
				PanelBody,
				{ title: __('Wrapper'), initialOpen: true, key: 'wrapper' },
				createElement(
					'div',
					{ className: 'pb-wrapper-group-heading' },
					__('Width')
				),
				createElement(
					'div',
					{ className: 'pb-layout-subheading' },
					__('Desktop')
				),
				createElement(RadioControl, {
					label: '',
					selected: attributes.containerWidth,
					options: WIDTH_OPTIONS,
					onChange: (value) => setAttributes({ containerWidth: value }),
				}),
						attributes.containerWidth === 'custom'
							? createElement(TextControl, {
									label: __('Custom Width (px)'),
									type: 'number',
									value: attributes.customWidth || '',
									onChange: (value) =>
										setAttributes({
										customWidth: value === '' ? null : parseInt(value, 10) || null,
										}),
							  })
							: null,
				createElement(
					'div',
					{ className: 'pb-layout-subheading' },
					__('Mobile')
				),
				createElement(RadioControl, {
					label: '',
					selected: attributes.containerWidthMobile || 'inherit',
					options: MOBILE_WIDTH_OPTIONS,
					onChange: (value) => setAttributes({ containerWidthMobile: value }),
				}),
				attributes.containerWidthMobile === 'custom'
					? createElement(TextControl, {
							label: __('Custom Width Mobile (px)'),
							type: 'number',
							value: attributes.customWidthMobile || 360,
							onChange: (value) =>
								setAttributes({
									customWidthMobile: parseInt(value, 10) || 360,
								}),
					  })
					: null,
				createElement(
					'div',
					{ className: 'pb-wrapper-group-heading' },
					__('Height')
				),
				createElement(
					'div',
					{ className: 'pb-layout-subheading' },
					__('Desktop')
				),
				createElement(RadioControl, {
					label: '',
					selected: attributes.heightMode || 'auto',
					options: HEIGHT_OPTIONS,
					onChange: (value) => setAttributes({ heightMode: value }),
				}),
				attributes.heightMode === 'custom'
					? createElement(TextControl, {
							label: __('Custom Height (px)'),
							type: 'number',
							value: attributes.customHeight || '',
							onChange: (value) =>
								setAttributes({
									customHeight: value === '' ? null : parseInt(value, 10) || null,
								}),
					  })
					: null,
				createElement(
					'div',
					{ className: 'pb-layout-subheading' },
					__('Mobile')
				),
				createElement(RadioControl, {
					label: '',
					selected: attributes.mobileHeightMode || 'inherit',
					options: MOBILE_HEIGHT_OPTIONS,
					onChange: (value) => setAttributes({ mobileHeightMode: value }),
				}),
				attributes.mobileHeightMode === 'custom'
					? createElement(TextControl, {
							label: __('Custom Height Mobile (px)'),
							type: 'number',
							value: attributes.customHeightMobile || '',
							onChange: (value) =>
								setAttributes({
									customHeightMobile:
										value === '' ? null : parseInt(value, 10) || null,
								}),
					  })
					: null
			),
			createElement(
				PanelBody,
				{ title: __('Background'), initialOpen: false, key: 'background' },
				createElement(RadioControl, {
					label: __('Background Type'),
					selected: attributes.backgroundType,
					options: BACKGROUND_TYPE_OPTIONS,
					onChange: (value) => setAttributes({ backgroundType: value }),
				}),
				attributes.backgroundType === 'color'
					? createElement(
							'div',
							{ className: 'pb-container-editor__color' },
							createElement(ColorPicker, {
								color: attributes.backgroundColor || '#ffffff',
								onChangeComplete: (color) =>
									setAttributes({ backgroundColor: color.hex }),
								disableAlpha: false,
							})
					  )
					: null,
				attributes.backgroundType === 'image'
					? createElement(
							BaseControl,
							{ label: __('Background Image') },
							createElement(
								'div',
								{ className: 'pb-container-editor__media' },
								attributes.backgroundImageUrl
									? createElement('img', {
											src: attributes.backgroundImageUrl,
											alt: '',
											className: 'pb-container-editor__media-preview',
									  })
									: null,
								createElement(
									MediaUploadCheck,
									{},
									createElement(MediaUpload, {
										onSelect: (media) =>
											setAttributes({
												backgroundImageId: media?.id || 0,
												backgroundImageUrl: media?.url || '',
											}),
										allowedTypes: ['image'],
										multiple: false,
										value: attributes.backgroundImageId || 0,
										render: (mediaProps) =>
											createElement(
												Button,
												{
													onClick: mediaProps.open,
													variant: 'secondary',
												},
												attributes.backgroundImageUrl
													? __('Replace image')
													: __('Select image')
											),
									})
								),
								attributes.backgroundImageUrl
									? createElement(
											Button,
											{
												onClick: () =>
													setAttributes({
														backgroundImageId: 0,
														backgroundImageUrl: '',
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
				attributes.backgroundType === 'image'
					? createElement(
							BaseControl,
							{ label: __('Overlay Color') },
							createElement(ColorPicker, {
								color: attributes.backgroundOverlayColor || 'rgba(0,0,0,0)',
								onChange: (value) =>
									setAttributes({ backgroundOverlayColor: value }),
								disableAlpha: false,
							})
					  )
					: null
			),
			createElement(
				PanelBody,
				{ title: __('Layout'), initialOpen: true, key: 'layout' },
				createElement(RadioControl, {
					label: __('Alignment'),
					selected: attributes.alignment || 'left',
					options: [
						{ value: 'left', label: __('Left') },
						{ value: 'center', label: __('Center') },
						{ value: 'right', label: __('Right') },
					],
					onChange: (value) => setAttributes({ alignment: value }),
				}),
				createElement(
					'div',
					{ className: 'pb-layout-subheading' },
					__('Mobile')
				),
				createElement(RadioControl, {
					label: __('Mobile Alignment'),
					selected: attributes.mobileAlignment || '',
					options: [
						{ value: '', label: __('Same as desktop') },
						{ value: 'left', label: __('Left') },
						{ value: 'center', label: __('Center') },
						{ value: 'right', label: __('Right') },
					],
					onChange: (value) => setAttributes({ mobileAlignment: value }),
				})
			),
		]
			.concat(renderSpacingPanels({ attributes, setAttributes }));

		return [
			createElement(
				InspectorControls,
				{ key: 'inspector' },
				inspectorPanels
			),
			createElement(
				'div',
				blockProps,
				attributes.backgroundType === 'image' &&
				attributes.backgroundImageUrl &&
				attributes.backgroundOverlayColor
					? createElement('div', {
							className: 'pb-container__overlay',
							'aria-hidden': true,
					  })
					: null,
				createElement(
					'div',
					{ className: getContainerShellClassNames(attributes) },
					createElement(
						'div',
						{
							className: getContainerInnerClassNames(attributes),
							style: getContainerInnerStyle(attributes),
						},
						createElement(InnerBlocks, {
							templateLock: false,
						})
					)
				)
			),
		];
	},

	save: function () {
		return createElement(InnerBlocks.Content);
	},
});
