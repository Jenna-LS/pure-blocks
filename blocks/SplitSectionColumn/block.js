import { registerBlockType, store as blocksStore } from '@wordpress/blocks';
import { InnerBlocks, useBlockProps } from '@wordpress/block-editor';
import { createElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { useSelect } from '@wordpress/data';

registerBlockType('pure-blocks/split-section-column', {
	title: __('PB: Split Section Column'),
	icon: 'editor-table',
	category: 'pure-blocks',
	parent: ['pure-blocks/split-section'],
	supports: {
		anchor: false,
		className: false,
		reusable: false,
	},

	edit: function () {
		const blockProps = useBlockProps({
			className: 'pb-split-section__col',
		});

		const allowedBlocks = useSelect((select) => {
			return select(blocksStore)
				.getBlockTypes()
				.map((blockType) => blockType.name)
				.filter(
					(name) =>
						!['pure-blocks/split-section', 'pure-blocks/split-section-column'].includes(
							name
						)
				);
		}, []);

		return createElement(
			'div',
			blockProps,
			createElement(
				'div',
				{ className: 'pb-split-section__inner' },
				createElement(InnerBlocks, {
					allowedBlocks,
					templateLock: false,
				})
			)
		);
	},

	save: function () {
		return null;
	},
});
