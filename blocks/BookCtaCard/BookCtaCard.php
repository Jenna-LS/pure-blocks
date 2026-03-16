<?php
/**
 * Book CTA Card Block
 *
 * @package PureBlocks
 */

namespace PureBlocks\Blocks;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class BookCtaCard extends Block {
	protected $attributes = array(
		'anchor' => array(
			'type' => 'string',
		),
		'imageId' => array(
			'type'    => 'number',
			'default' => 0,
		),
		'imageUrl' => array(
			'type'    => 'string',
			'default' => '',
		),
		'imageAlt' => array(
			'type'    => 'string',
			'default' => '',
		),
		'leftMode' => array(
			'type'    => 'string',
			'default' => 'default',
		),
		'leftBackgroundColor' => array(
			'type'    => 'string',
			'default' => '#fcfcfc',
		),
		'overline' => array(
			'type'    => 'string',
			'default' => '',
		),
		'title' => array(
			'type'    => 'string',
			'default' => '',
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

new BookCtaCard();
