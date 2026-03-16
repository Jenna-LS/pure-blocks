import { registerBlockType } from '@wordpress/blocks';
import {
	InspectorControls,
	InnerBlocks,
	MediaUpload,
	MediaUploadCheck,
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
	SPACING_MARGIN_ATTRIBUTES,
	getSpacingStyleVars,
	renderSpacingPanels,
} from '../../assets/js/modules/spacing';

const LEFT_MODE_OPTIONS = [
	{ value: 'default', label: __('Default') },
	{ value: 'cover', label: __('Cover') },
];

const ALLOWED_BLOCKS = [
	'core/paragraph',
	'core/list',
	'core/separator',
	'pure-blocks/buttons',
];

function sanitizeInlineBreaks(value) {
	if (!value) {
		return '';
	}

	const wrapper = document.createElement('div');
	wrapper.innerHTML = value;

	function walk(node) {
		Array.from(node.childNodes).forEach((child) => {
			if (child.nodeType === 1) {
				if (child.tagName !== 'BR') {
					const fragment = document.createDocumentFragment();
					while (child.firstChild) {
						fragment.appendChild(child.firstChild);
					}
					child.parentNode.replaceChild(fragment, child);
					return;
				}

				Array.from(child.attributes).forEach((attribute) => {
					child.removeAttribute(attribute.name);
				});
			}

			if (child.nodeType === 1) {
				walk(child);
			}
		});
	}

	walk(wrapper);
	return wrapper.innerHTML;
}

function getColorValue(color, fallback) {
	if (!color) {
		return fallback;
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

	return fallback;
}

function getBlockStyle(attributes) {
	return {
		...getSpacingStyleVars(attributes, {
			includePadding: false,
			includeMargin: true,
			marginTopVar: '--pb-book-cta-card-margin-top',
			marginBottomVar: '--pb-book-cta-card-margin-bottom',
			marginTopMobileVar: '--pb-book-cta-card-margin-top-mobile',
			marginBottomMobileVar: '--pb-book-cta-card-margin-bottom-mobile',
		}),
		'--pb-book-cta-card-left-bg': attributes.leftBackgroundColor || '#fcfcfc',
	};
}

registerBlockType('pure-blocks/book-cta-card', {
	title: __('PB: Book CTA Card'),
	icon: 'index-card',
	category: 'pure-blocks',
	attributes: {
		anchor: {
			type: 'string',
		},
		imageId: {
			type: 'number',
			default: 0,
		},
		imageUrl: {
			type: 'string',
			default: '',
		},
		imageAlt: {
			type: 'string',
			default: '',
		},
		leftMode: {
			type: 'string',
			default: 'default',
		},
		leftBackgroundColor: {
			type: 'string',
			default: '#fcfcfc',
		},
		overline: {
			type: 'string',
			default: '',
		},
		title: {
			type: 'string',
			default: '',
		},
		...SPACING_MARGIN_ATTRIBUTES,
	},

	edit: function ({ attributes, setAttributes }) {
		const inspectorPanels = [
			createElement(
				PanelBody,
				{ title: __('Media'), initialOpen: true, key: 'media' },
				createElement(
					BaseControl,
					{ label: __('Image') },
					createElement(
						'div',
						{ className: 'pb-book-cta-card-editor__media' },
						attributes.imageUrl
							? createElement('img', {
									src: attributes.imageUrl,
									alt: '',
									className: 'pb-book-cta-card-editor__media-preview',
							  })
							: null,
						createElement(
							MediaUploadCheck,
							{},
							createElement(MediaUpload, {
								onSelect: (media) =>
									setAttributes({
										imageId: media?.id || 0,
										imageUrl: media?.url || '',
										imageAlt: media?.alt || media?.title || '',
									}),
								allowedTypes: ['image'],
								multiple: false,
								value: attributes.imageId || 0,
								render: (mediaProps) =>
									createElement(
										Button,
										{
											onClick: mediaProps.open,
											variant: 'secondary',
										},
										attributes.imageUrl
											? __('Replace image')
											: __('Select image')
									),
							})
						),
						attributes.imageUrl
							? createElement(
									Button,
									{
										onClick: () =>
											setAttributes({
												imageId: 0,
												imageUrl: '',
												imageAlt: '',
											}),
										variant: 'tertiary',
										isDestructive: true,
									},
									__('Remove image')
							  )
							: null
					)
				),
				createElement(RadioControl, {
					label: __('Left Mode'),
					selected: attributes.leftMode || 'default',
					options: LEFT_MODE_OPTIONS,
					onChange: (value) => setAttributes({ leftMode: value }),
				}),
				createElement(
					BaseControl,
					{ label: __('Left background color') },
					createElement(ColorPicker, {
						color: attributes.leftBackgroundColor || '#fcfcfc',
						onChangeComplete: (value) =>
							setAttributes({
								leftBackgroundColor: getColorValue(value, '#fcfcfc'),
							}),
						disableAlpha: false,
					})
				)
			),
			createElement(
				PanelBody,
				{ title: __('Content'), initialOpen: true, key: 'content' },
				createElement(TextControl, {
					label: __('Overline'),
					help: __('Allowed tag: <br>'),
					value: attributes.overline || '',
					onChange: (value) => setAttributes({ overline: value }),
				}),
				createElement(TextControl, {
					label: __('Title'),
					help: __('Allowed tag: <br>'),
					value: attributes.title || '',
					onChange: (value) => setAttributes({ title: value }),
				})
			),
			...renderSpacingPanels({
				attributes,
				setAttributes,
				supportsPadding: false,
				supportsMargin: true,
			}),
		];

		return [
			createElement(InspectorControls, { key: 'inspector' }, inspectorPanels),
			createElement(
				'div',
				{
					className: 'pb-book-cta-card',
					style: getBlockStyle(attributes),
					id: attributes.anchor || undefined,
				},
				createElement(
					'div',
					{
						className:
							'pb-book-cta-card__left' +
							((attributes.leftMode || 'default') === 'cover'
								? ' pb-book-cta-card__left--cover'
								: ''),
					},
					attributes.imageUrl
						? createElement('img', {
								src: attributes.imageUrl,
								alt: '',
						  })
						: null
				),
				createElement(
					'div',
					{ className: 'pb-book-cta-card__right' },
					attributes.overline
						? createElement('div', {
								className: 'pb-book-cta-card__overline',
								dangerouslySetInnerHTML: {
									__html: sanitizeInlineBreaks(attributes.overline),
								},
						  })
						: null,
					attributes.title
						? createElement('h2', {
								className: 'pb-book-cta-card__title',
								dangerouslySetInnerHTML: {
									__html: sanitizeInlineBreaks(attributes.title),
								},
						  })
						: null,
					createElement(
						'div',
						{ className: 'pb-book-cta-card__body' },
						createElement(InnerBlocks, {
							allowedBlocks: ALLOWED_BLOCKS,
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
