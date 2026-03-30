import { MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import {
	BaseControl,
	Button,
	PanelBody,
	SelectControl,
	TextControl,
	ToggleControl,
} from '@wordpress/components';
import { createElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

export const BUTTON_STYLE_OPTIONS = [
	{ value: 'btn', label: __('Default') },
	{ value: 'btn btn-blue', label: __('Blue') },
	{ value: 'btn btn-bluegray', label: __('Bluegray') },
	{ value: 'btn btn-black', label: __('Black') },
	{ value: 'btn btn-orange', label: __('Orange') },
];

export const BUTTONS_ATTRIBUTES = {
	buttons: {
		type: 'array',
		default: [
			{
				textHtml: 'Button',
				url: '',
				openInNewTab: false,
				relNoFollow: false,
				relSponsored: false,
				relNoOpener: true,
				relNoReferrer: false,
				iconId: 0,
				iconUrl: '',
				iconAlt: '',
				showArrow: false,
				styleVariant: 'btn',
				buttonId: '',
				buttonClassName: '',
				buttonWidth: null,
			},
		],
	},
};

export function getDefaultButton() {
	return {
		textHtml: 'Button',
		url: '',
		openInNewTab: false,
		relNoFollow: false,
		relSponsored: false,
		relNoOpener: true,
		relNoReferrer: false,
		iconId: 0,
		iconUrl: '',
		iconAlt: '',
		showArrow: false,
		styleVariant: 'btn',
		buttonId: '',
		buttonClassName: '',
		buttonWidth: null,
	};
}

export function cloneButtons(buttons) {
	return JSON.parse(JSON.stringify(buttons || []));
}

export function getButtonRelValue(button = {}) {
	const rel = [];

	if (button.openInNewTab && button.relNoOpener) {
		rel.push('noopener');
	}

	if (button.relNoFollow) {
		rel.push('nofollow');
	}

	if (button.relSponsored) {
		rel.push('sponsored');
	}

	if (button.relNoReferrer) {
		rel.push('noreferrer');
	}

	return rel.join(' ');
}

export function sanitizeButtonTextHtml(html) {
	if (!html) {
		return '';
	}

	const allowedTags = ['BR', 'SPAN', 'I', 'EM', 'STRONG'];
	const wrapper = document.createElement('div');
	wrapper.innerHTML = html;

	function walk(node) {
		Array.from(node.childNodes).forEach((child) => {
			if (child.nodeType === 1) {
				if (!allowedTags.includes(child.tagName)) {
					const fragment = document.createDocumentFragment();
					while (child.firstChild) {
						fragment.appendChild(child.firstChild);
					}
					child.parentNode.replaceChild(fragment, child);
					return;
				}

				Array.from(child.attributes).forEach((attribute) => {
					if (attribute.name !== 'class') {
						child.removeAttribute(attribute.name);
					}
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

export function renderButtonsPanel({
	buttons,
	onAddButton,
	onRemoveButton,
	onUpdateButton,
	onPatchButton,
}) {
	return createElement(
		PanelBody,
		{ title: __('Buttons'), initialOpen: true },
		buttons.map((button, index) =>
			createElement(
				'div',
				{ key: index, className: 'button-settings' },
				createElement('h3', {}, __('Button') + ' ' + (index + 1)),
				createElement(TextControl, {
					label: __('Text HTML'),
					help: __('Allowed tags: <br>, <span>, <i>, <em>, <strong>'),
					value: button.textHtml || '',
					onChange: (value) => onUpdateButton(index, 'textHtml', value),
				}),
				createElement(TextControl, {
					label: __('URL'),
					value: button.url || '',
					onChange: (value) => onUpdateButton(index, 'url', value),
				}),
				createElement(SelectControl, {
					label: __('Style'),
					value: button.styleVariant || 'btn',
					options: BUTTON_STYLE_OPTIONS,
					onChange: (value) => onUpdateButton(index, 'styleVariant', value),
				}),
				createElement(
					BaseControl,
					{ label: __('Icon') },
					createElement(
						'div',
						{ className: 'pb-buttons-block__media-control' },
						createElement(
							MediaUploadCheck,
							{},
							createElement(MediaUpload, {
								onSelect: (media) => {
									onPatchButton(index, {
										iconId: media?.id || 0,
										iconUrl: media?.url || '',
										iconAlt: media?.alt || media?.title || '',
									});
								},
								allowedTypes: ['image'],
								multiple: false,
								value: button.iconId || 0,
								render: (mediaProps) =>
									createElement(
										'div',
										{},
										button.iconUrl
											? createElement('img', {
													src: button.iconUrl,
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
											button.iconUrl
												? __('Replace image')
												: __('Select image')
										),
										button.iconUrl
											? createElement(
													Button,
													{
														onClick: () =>
															onPatchButton(index, {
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
						)
					)
				),
				createElement(ToggleControl, {
					label: __('Show arrow'),
					checked: !!button.showArrow,
					onChange: (value) => onUpdateButton(index, 'showArrow', value),
				}),
				createElement(
					'details',
					{ className: 'pb-buttons-block__advanced' },
					createElement('summary', {}, __('Additional Options')),
					createElement(TextControl, {
						label: __('HTML ID'),
						value: button.buttonId || '',
						onChange: (value) => onUpdateButton(index, 'buttonId', value),
					}),
					createElement(TextControl, {
						label: __('Additional Classes'),
						value: button.buttonClassName || '',
						onChange: (value) =>
							onUpdateButton(index, 'buttonClassName', value),
					}),
					createElement(TextControl, {
						label: __('Width (px)'),
						type: 'number',
						value:
							button.buttonWidth === null || button.buttonWidth === undefined
								? ''
								: button.buttonWidth,
						onChange: (value) =>
							onUpdateButton(
								index,
								'buttonWidth',
								value === '' ? null : parseInt(value, 10) || null
							),
					}),
					createElement(ToggleControl, {
						label: __('Open in new tab'),
						checked: !!button.openInNewTab,
						onChange: (value) =>
							onUpdateButton(index, 'openInNewTab', value),
					}),
					createElement(ToggleControl, {
						label: __('Add rel="nofollow"'),
						checked: !!button.relNoFollow,
						onChange: (value) =>
							onUpdateButton(index, 'relNoFollow', value),
					}),
					createElement(ToggleControl, {
						label: __('Add rel="sponsored"'),
						checked: !!button.relSponsored,
						onChange: (value) =>
							onUpdateButton(index, 'relSponsored', value),
					}),
					createElement(ToggleControl, {
						label: __('Add rel="noopener"'),
						checked: !!button.relNoOpener,
						onChange: (value) =>
							onUpdateButton(index, 'relNoOpener', value),
					}),
					createElement(ToggleControl, {
						label: __('Add rel="noreferrer"'),
						checked: !!button.relNoReferrer,
						onChange: (value) =>
							onUpdateButton(index, 'relNoReferrer', value),
					})
				),
				createElement(
					Button,
					{
						onClick: () => onRemoveButton(index),
						isDestructive: true,
						isSmall: true,
					},
					__('Remove button')
				)
			)
		),
		createElement(
			Button,
			{
				onClick: onAddButton,
				isPrimary: true,
			},
			__('Add Button')
		)
	);
}

export function renderButtonPreview(button, key) {
	const className =
		(button.styleVariant || 'btn') +
		(button.showArrow ? ' btn-arrow' : '') +
		(button.buttonClassName ? ' ' + button.buttonClassName : '');

	const linkProps = {
		key,
		className,
		href: button.url || '#',
		onClick: (event) => event.preventDefault(),
	};

	if (button.buttonId) {
		linkProps.id = button.buttonId;
	}

	if (button.buttonWidth) {
		linkProps.style = {
			width: `${button.buttonWidth}px`,
			maxWidth: '100%',
		};
	}

	if (button.openInNewTab) {
		linkProps.target = '_blank';
	}

	const rel = getButtonRelValue(button);
	if (rel) {
		linkProps.rel = rel;
	}

	return createElement(
		'a',
		linkProps,
		button.iconUrl
			? createElement('img', {
					src: button.iconUrl,
					alt: button.iconAlt || '',
					className: 'btn-icon',
					key: 'icon',
			  })
			: null,
		createElement('span', {
			className: 'pb-buttons__text',
			key: 'text',
			dangerouslySetInnerHTML: {
				__html: sanitizeButtonTextHtml(button.textHtml || __('Button')),
			},
		})
	);
}
