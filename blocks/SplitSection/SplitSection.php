<?php
/**
 * Split Section Block
 *
 * @package PureBlocks
 */

namespace PureBlocks\Blocks;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class SplitSection extends Block {
	protected $attributes = array(
		'anchor' => array(
			'type' => 'string',
		),
		'leftBackgroundColor' => array(
			'type'    => 'string',
			'default' => '#fafaf8',
		),
		'rightBackgroundColor' => array(
			'type'    => 'string',
			'default' => '#eef8df',
		),
		'marginTop' => array(
			'type'    => 'number',
			'default' => null,
		),
		'marginBottom' => array(
			'type'    => 'number',
			'default' => null,
		),
		'marginTopMobile' => array(
			'type'    => 'number',
			'default' => null,
		),
		'marginBottomMobile' => array(
			'type'    => 'number',
			'default' => null,
		),
	);

	protected function prepare_template_data( $attributes, $content = '' ) {
		return array(
			'attributes' => $attributes,
			'content'    => $content,
		);
	}
}

new SplitSection();
