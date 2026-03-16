/**
 * Buttons Block for Gutenberg Editor
 *
 * @package PureBlocks
 */

import { registerBlockType } from '@wordpress/blocks';
import { InspectorControls } from '@wordpress/block-editor';
import { createElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

import {
	BUTTONS_ATTRIBUTES,
	cloneButtons,
	getDefaultButton,
	renderButtonPreview,
	renderButtonsPanel,
} from '../../assets/js/modules/buttons';
import {
	LAYOUT_ATTRIBUTES,
	getLayoutClassNames,
	getLayoutStyleVars,
	renderLayoutPanels,
} from '../../assets/js/modules/layout';
import {
	SPACING_ATTRIBUTES,
	getSpacingStyleVars,
	renderSpacingPanels,
} from '../../assets/js/modules/spacing';

function getButtonsContainerClassNames(attributes) {
	return getLayoutClassNames(attributes, {
		baseClass: 'pb-buttons',
		defaultAlignment: 'left',
		defaultDirection: 'row',
	}).join(' ');
}

function getButtonsContainerStyle(attributes) {
	return getLayoutStyleVars(attributes, {
		gapVar: '--pb-buttons-gap',
		mobileGapVar: '--pb-buttons-mobile-gap',
		defaultGap: 16,
	});
}

function getButtonsBlockStyle(attributes) {
	return getSpacingStyleVars(attributes, {
		topVar: '--pb-buttons-padding-top',
		bottomVar: '--pb-buttons-padding-bottom',
		topMobileVar: '--pb-buttons-padding-top-mobile',
		bottomMobileVar: '--pb-buttons-padding-bottom-mobile',
	});
}

registerBlockType('pure-blocks/buttons', {
	title: __('PB: Buttons'),
	icon: 'button',
	category: 'pure-blocks',
	attributes: {
		anchor: {
			type: 'string',
		},
		...BUTTONS_ATTRIBUTES,
		...LAYOUT_ATTRIBUTES,
		...SPACING_ATTRIBUTES,
	},

	edit: function (props) {
		const { attributes, setAttributes } = props;
		const buttons =
			attributes.buttons && attributes.buttons.length
				? attributes.buttons
				: [getDefaultButton()];

		if (buttons !== attributes.buttons) {
			setAttributes({ buttons });
		}

		function updateButtons(nextButtons) {
			setAttributes({ buttons: nextButtons });
		}

		function addButton() {
			const nextButtons = cloneButtons(buttons);
			nextButtons.push(getDefaultButton());
			updateButtons(nextButtons);
		}

		function removeButton(index) {
			const nextButtons = cloneButtons(buttons);
			nextButtons.splice(index, 1);
			updateButtons(nextButtons.length ? nextButtons : [getDefaultButton()]);
		}

		function updateButton(index, field, value) {
			const nextButtons = cloneButtons(buttons);
			if (!nextButtons[index]) {
				return;
			}

			nextButtons[index][field] = value;
			updateButtons(nextButtons);
		}

		function patchButton(index, patch) {
			const nextButtons = cloneButtons(buttons);
			if (!nextButtons[index]) {
				return;
			}

			nextButtons[index] = {
				...nextButtons[index],
				...patch,
			};

			updateButtons(nextButtons);
		}

		const inspectorPanels = []
			.concat(renderLayoutPanels({ attributes, setAttributes }))
			.concat(renderSpacingPanels({ attributes, setAttributes }))
			.concat(
				renderButtonsPanel({
					buttons,
					onAddButton: addButton,
					onRemoveButton: removeButton,
					onUpdateButton: updateButton,
					onPatchButton: patchButton,
				})
			);

		const inspectorControls = createElement(
			InspectorControls,
			{ key: 'inspector' },
			inspectorPanels
		);

		const preview = createElement(
			'div',
			{
				className: getButtonsContainerClassNames(attributes),
				style: getButtonsContainerStyle(attributes),
			},
			buttons.map((button, index) => renderButtonPreview(button, index))
		);

		return [
			inspectorControls,
			createElement(
				'div',
				{
					className: 'pb-buttons-block pb-buttons-block-preview',
					style: getButtonsBlockStyle(attributes),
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
