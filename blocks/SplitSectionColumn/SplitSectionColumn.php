<?php
/**
 * Split Section Column Block
 *
 * @package PureBlocks
 */

namespace PureBlocks\Blocks;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class SplitSectionColumn extends Block {
	protected $supports = array(
		'className' => false,
		'anchor'    => false,
		'inserter'  => false,
		'reusable'  => false,
	);

	protected function prepare_template_data( $attributes, $content = '' ) {
		return array(
			'attributes' => $attributes,
			'content'    => $content,
		);
	}
}

new SplitSectionColumn();
