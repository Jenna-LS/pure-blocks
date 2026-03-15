<?php
/**
 * Numbered Cards Block
 *
 * @package PureBlocks
 */

namespace PureBlocks\Blocks;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class NumberedCards extends Block {
	protected $attributes = array(
		'anchor' => array(
			'type' => 'string',
		),
		'items' => array(
			'type'    => 'array',
			'default' => array(
				array(
					'title'       => 'Card title',
					'text'        => '',
					'number'      => '01',
					'iconId'      => 0,
					'iconUrl'     => '',
					'iconAlt'     => '',
				),
			),
		),
		'layout' => array(
			'type'    => 'string',
			'default' => 'stack',
		),
		'numberingMode' => array(
			'type'    => 'string',
			'default' => 'auto',
		),
		'numberStart' => array(
			'type'    => 'number',
			'default' => 1,
		),
		'numberColor' => array(
			'type'    => 'string',
			'default' => 'default',
		),
		'gap' => array(
			'type'    => 'number',
			'default' => 16,
		),
		'mobileGap' => array(
			'type'    => 'number',
			'default' => null,
		),
		'paddingTop' => array(
			'type'    => 'number',
			'default' => 0,
		),
		'paddingBottom' => array(
			'type'    => 'number',
			'default' => 0,
		),
		'paddingTopMobile' => array(
			'type'    => 'number',
			'default' => null,
		),
		'paddingBottomMobile' => array(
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

new NumberedCards();
