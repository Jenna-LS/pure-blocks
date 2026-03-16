/**
 * Page Hero Block for Gutenberg Editor
 *
 * @package PureBlocks
 */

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
	SPACING_ATTRIBUTES,
	getSpacingStyleVars,
	renderSpacingPanels,
} from '../../assets/js/modules/spacing';

const MEDIA_MODE_OPTIONS = [
	{ value: 'cover', label: __('Cover') },
	{ value: 'contained', label: __('Contained') },
];

const ALLOWED_BLOCKS = [
	'core/heading',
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

function getBlockStyle(attributes) {
	const style = {
		...getSpacingStyleVars(attributes, {
			includePadding: true,
			includeMargin: false,
			topVar: '--pb-page-hero-padding-top',
			bottomVar: '--pb-page-hero-padding-bottom',
			topMobileVar: '--pb-page-hero-padding-top-mobile',
			bottomMobileVar: '--pb-page-hero-padding-bottom-mobile',
		}),
	};

	if (attributes.mediaMode === 'contained' && attributes.mediaBackgroundColor) {
		style['--pb-page-hero-media-bg'] = attributes.mediaBackgroundColor;
	}

	return style;
}

registerBlockType('pure-blocks/page-hero', {
	title: __('PB: Page Hero'),
	icon: 'cover-image',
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
		mediaMode: {
			type: 'string',
			default: 'cover',
		},
		mediaBackgroundColor: {
			type: 'string',
			default: '#eff1f6',
		},
		overline: {
			type: 'string',
			default: '',
		},
		title: {
			type: 'string',
			default: '',
		},
		...SPACING_ATTRIBUTES,
	},

	edit: function ({ attributes, setAttributes }) {
		const inspectorPanels = [
			createElement(
				PanelBody,
				{ title: __('Media Settings'), initialOpen: true, key: 'media' },
				createElement(
					BaseControl,
					{ label: __('Image') },
					createElement(
						'div',
						{ className: 'pb-page-hero-editor__media' },
						attributes.imageUrl
							? createElement('img', {
									src: attributes.imageUrl,
									alt: '',
									className: 'pb-page-hero-editor__media-preview',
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
					label: __('Image Display'),
					selected: attributes.mediaMode || 'cover',
					options: MEDIA_MODE_OPTIONS,
					onChange: (value) => setAttributes({ mediaMode: value }),
				}),
				attributes.mediaMode === 'contained'
					? createElement(
							BaseControl,
							{ label: __('Background Color') },
							createElement(ColorPicker, {
								color: attributes.mediaBackgroundColor || '#eff1f6',
								onChangeComplete: (value) =>
									setAttributes({
										mediaBackgroundColor: value?.hex || '#eff1f6',
									}),
								disableAlpha: false,
							})
					  )
					: null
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
		].concat(renderSpacingPanels({ attributes, setAttributes }));

		return [
			createElement(
				InspectorControls,
				{ key: 'inspector' },
				inspectorPanels
			),
			createElement(
				'section',
				{
					className: 'pb-page-hero',
					style: getBlockStyle(attributes),
					id: attributes.anchor || undefined,
				},
				createElement(
					'div',
					{ className: 'container' },
					createElement(
						'div',
						{ className: 'pb-page-hero__inner' },
						createElement(
							'div',
							{
								className:
									'pb-page-hero__media pb-page-hero__media--' +
									(attributes.mediaMode || 'cover'),
							},
							attributes.imageUrl
								? createElement('img', {
										src: attributes.imageUrl,
										alt: '',
										className: 'pb-page-hero__image',
								  })
								: createElement(
										'div',
										{ className: 'pb-page-hero__media-placeholder' },
										__('Select image')
								  )
						),
						createElement(
							'div',
							{ className: 'pb-page-hero__content' },
							attributes.overline
								? createElement(
										'div',
										{
											className: 'pb-page-hero__overline',
											dangerouslySetInnerHTML: {
												__html: sanitizeInlineBreaks(attributes.overline),
											},
										}
								  )
								: null,
							attributes.title
								? createElement(
										'h1',
										{
											className: 'pb-page-hero__title',
											dangerouslySetInnerHTML: {
												__html: sanitizeInlineBreaks(attributes.title),
											},
										}
								  )
								: null,
							createElement(
								'div',
								{ className: 'pb-page-hero__body' },
								createElement(InnerBlocks, {
									allowedBlocks: ALLOWED_BLOCKS,
									templateLock: false,
								})
							)
						)
					)
				)
			),
		];
	},

	save: function () {
		return createElement(InnerBlocks.Content);
	},
});
