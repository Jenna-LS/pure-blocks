<?php
/**
 * Accordion Block
 *
 * @package PureBlocks
 */

namespace PureBlocks\Blocks;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Accordion extends Block {
	protected $attributes = array(
		'anchor' => array(
			'type' => 'string',
		),
		'items' => array(
			'type'    => 'array',
			'default' => array(
				array(
					'question' => 'Accordion question',
					'answer'   => 'Accordion answer',
				),
			),
		),
		'openFirstItem' => array(
			'type'    => 'boolean',
			'default' => true,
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

new Accordion();
