<?php
/**
 * Container Block
 *
 * @package PureBlocks
 */

namespace PureBlocks\Blocks;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Container extends Block {
	protected $attributes = array(
		'anchor' => array(
			'type' => 'string',
		),
		'tagName' => array(
			'type'    => 'string',
			'default' => 'section',
		),
		'backgroundType' => array(
			'type'    => 'string',
			'default' => 'none',
		),
		'backgroundColor' => array(
			'type'    => 'string',
			'default' => '',
		),
		'backgroundImageId' => array(
			'type'    => 'number',
			'default' => 0,
		),
		'backgroundImageUrl' => array(
			'type'    => 'string',
			'default' => '',
		),
		'backgroundOverlayColor' => array(
			'type'    => 'string',
			'default' => '',
		),
		'containerWidth' => array(
			'type'    => 'string',
			'default' => 'theme',
		),
		'customWidth' => array(
			'type'    => 'number',
			'default' => null,
		),
		'containerWidthMobile' => array(
			'type'    => 'string',
			'default' => 'inherit',
		),
		'customWidthMobile' => array(
			'type'    => 'number',
			'default' => 360,
		),
		'alignment' => array(
			'type'    => 'string',
			'default' => 'left',
		),
		'mobileAlignment' => array(
			'type'    => 'string',
			'default' => '',
		),
		'heightMode' => array(
			'type'    => 'string',
			'default' => 'auto',
		),
		'mobileHeightMode' => array(
			'type'    => 'string',
			'default' => 'inherit',
		),
		'customHeight' => array(
			'type'    => 'number',
			'default' => null,
		),
		'customHeightMobile' => array(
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

new Container();
