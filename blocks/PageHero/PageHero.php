<?php
/**
 * Page Hero Block
 *
 * @package PureBlocks
 */

namespace PureBlocks\Blocks;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class PageHero extends Block {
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
		'mediaMode' => array(
			'type'    => 'string',
			'default' => 'cover',
		),
		'mediaBackgroundColor' => array(
			'type'    => 'string',
			'default' => '#eff1f6',
		),
		'overline' => array(
			'type'    => 'string',
			'default' => '',
		),
		'title' => array(
			'type'    => 'string',
			'default' => '',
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

new PageHero();
