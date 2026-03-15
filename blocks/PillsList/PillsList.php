<?php
/**
 * Pills List Block
 *
 * @package PureBlocks
 */

namespace PureBlocks\Blocks;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class PillsList extends Block {
	protected $attributes = array(
		'anchor' => array(
			'type' => 'string',
		),
		'items' => array(
			'type'    => 'array',
			'default' => array(
				array(
					'text'    => 'Pill text',
					'iconId'  => 0,
					'iconUrl' => '',
					'iconAlt' => '',
				),
			),
		),
		'gap' => array(
			'type'    => 'number',
			'default' => 8,
		),
		'mobileGap' => array(
			'type'    => 'number',
			'default' => 8,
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
		'useSharedIcon' => array(
			'type'    => 'boolean',
			'default' => true,
		),
		'sharedIconId' => array(
			'type'    => 'number',
			'default' => 0,
		),
		'sharedIconUrl' => array(
			'type'    => 'string',
			'default' => '',
		),
		'sharedIconAlt' => array(
			'type'    => 'string',
			'default' => '',
		),
		'itemBackgroundColor' => array(
			'type'    => 'string',
			'default' => '#ffffff',
		),
		'itemBorderColor' => array(
			'type'    => 'string',
			'default' => 'transparent',
		),
	);

	protected function prepare_template_data( $attributes, $content = '' ) {
		return array(
			'attributes' => $attributes,
			'content'    => $content,
		);
	}
}

new PillsList();
