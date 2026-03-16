import { registerBlockType } from '@wordpress/blocks';
import { InspectorControls } from '@wordpress/block-editor';
import { Button, PanelBody, TextControl, TextareaControl, ToggleControl } from '@wordpress/components';
import { createElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

import {
	SPACING_MARGIN_ATTRIBUTES,
	getSpacingStyleVars,
	renderSpacingPanels,
} from '../../assets/js/modules/spacing';

function getDefaultItem() {
	return {
		question: 'Accordion question',
		answer: 'Accordion answer',
	};
}

function cloneItems(items) {
	return JSON.parse(JSON.stringify(items || []));
}

function getBlockStyle(attributes) {
	return getSpacingStyleVars(attributes, {
		includePadding: false,
		includeMargin: true,
		marginTopVar: '--pb-accordion-margin-top',
		marginBottomVar: '--pb-accordion-margin-bottom',
		marginTopMobileVar: '--pb-accordion-margin-top-mobile',
		marginBottomMobileVar: '--pb-accordion-margin-bottom-mobile',
	});
}

function renderIcon(type) {
	if (type === 'minus') {
		return createElement(
			'svg',
			{
				width: 24,
				height: 24,
				viewBox: '0 0 24 24',
				fill: 'none',
				xmlns: 'http://www.w3.org/2000/svg',
			},
			createElement('path', {
				d: 'M8 12H16M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z',
				stroke: '#3B5BBE',
				strokeWidth: 2,
				strokeLinecap: 'round',
				strokeLinejoin: 'round',
			})
		);
	}

	return createElement(
		'svg',
		{
			width: 24,
			height: 24,
			viewBox: '0 0 24 24',
			fill: 'none',
			xmlns: 'http://www.w3.org/2000/svg',
		},
		createElement('path', {
			d: 'M12 8V16M8 12H16M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z',
			stroke: '#3B5BBE',
			strokeOpacity: 0.878431,
			strokeWidth: 2,
			strokeLinecap: 'round',
			strokeLinejoin: 'round',
		})
	);
}

registerBlockType('pure-blocks/accordion', {
	title: __('PB: Accordion'),
	icon: 'list-view',
	category: 'pure-blocks',
	attributes: {
		anchor: {
			type: 'string',
		},
		items: {
			type: 'array',
			default: [getDefaultItem()],
		},
		openFirstItem: {
			type: 'boolean',
			default: true,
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

		const inspectorPanels = [
			createElement(
				PanelBody,
				{ title: __('Accordion'), initialOpen: true, key: 'settings' },
				createElement(ToggleControl, {
					label: __('Open first item by default'),
					checked: !!attributes.openFirstItem,
					onChange: (value) => setAttributes({ openFirstItem: value }),
				})
			),
			...renderSpacingPanels({
				attributes,
				setAttributes,
				supportsPadding: false,
				supportsMargin: true,
			}),
			createElement(
				PanelBody,
				{ title: __('Items'), initialOpen: true, key: 'items' },
				items.map((item, index) =>
					createElement(
						'div',
						{ key: index, className: 'pb-accordion-editor__item-settings' },
						createElement('h3', {}, __('Item') + ' ' + (index + 1)),
						createElement(TextControl, {
							label: __('Question'),
							value: item.question || '',
							onChange: (value) => updateItem(index, 'question', value),
						}),
						createElement(TextareaControl, {
							label: __('Answer'),
							rows: 4,
							value: item.answer || '',
							onChange: (value) => updateItem(index, 'answer', value),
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
		];

		const preview = createElement(
			'div',
			{ className: 'pb-accordion', 'data-accordion': true },
			items.map((item, index) => {
				const isOpen = !!attributes.openFirstItem && index === 0;

				return createElement(
					'div',
					{
						key: index,
						className: `pb-accordion__item${isOpen ? ' is-open' : ''}`,
					},
					createElement(
						'button',
						{
							className: 'pb-accordion__header',
							type: 'button',
							'aria-expanded': isOpen ? 'true' : 'false',
						},
						createElement(
							'span',
							{ className: 'pb-accordion__question' },
							item.question || __('Accordion question')
						),
						createElement(
							'span',
							{ className: 'pb-accordion__icon pb-accordion__icon--plus', 'aria-hidden': true },
							renderIcon('plus')
						),
						createElement(
							'span',
							{ className: 'pb-accordion__icon pb-accordion__icon--minus', 'aria-hidden': true },
							renderIcon('minus')
						)
					),
					createElement(
						'div',
						{
							className: 'pb-accordion__content',
							style: isOpen ? { maxHeight: 'none' } : undefined,
						},
						item.answer || __('Accordion answer')
					)
				);
			})
		);

		return [
			createElement(InspectorControls, { key: 'inspector' }, inspectorPanels),
			createElement(
				'div',
				{
					className: 'pb-accordion-block',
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
