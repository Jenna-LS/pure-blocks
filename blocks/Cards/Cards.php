<?php
/**
 * Cards Block
 *
 * @package PureBlocks
 */

namespace PureBlocks\Blocks;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Cards extends Block {
	protected $attributes = array(
		'anchor' => array(
			'type' => 'string',
		),
		'items' => array(
			'type'    => 'array',
			'default' => array(
				array(
					'title'          => 'Card title',
					'text'           => 'Card text',
					'icons'          => array(),
					'buttonTextHtml' => '',
					'buttonUrl'      => '',
					'buttonStyle'    => 'btn',
					'buttonArrow'    => false,
					'buttonNewTab'   => false,
					'buttonNoFollow' => false,
					'buttonSponsored'=> false,
					'buttonNoOpener' => true,
					'buttonNoReferrer' => false,
				),
			),
		),
		'align' => array(
			'type'    => 'string',
			'default' => 'left',
		),
		'columns' => array(
			'type'    => 'number',
			'default' => 3,
		),
		'gap' => array(
			'type'    => 'number',
			'default' => 20,
		),
		'mobileGap' => array(
			'type'    => 'number',
			'default' => 20,
		),
		'type' => array(
			'type'    => 'string',
			'default' => 'default',
		),
		'customPaddingVertical' => array(
			'type'    => 'number',
			'default' => 40,
		),
		'customPaddingHorizontal' => array(
			'type'    => 'number',
			'default' => 40,
		),
		'customPaddingVerticalMobile' => array(
			'type'    => 'number',
			'default' => 20,
		),
		'customPaddingHorizontalMobile' => array(
			'type'    => 'number',
			'default' => 20,
		),
		'showIcons' => array(
			'type'    => 'boolean',
			'default' => true,
		),
		'wideIcons' => array(
			'type'    => 'boolean',
			'default' => false,
		),
		'iconSize' => array(
			'type'    => 'number',
			'default' => 48,
		),
		'iconGap' => array(
			'type'    => 'number',
			'default' => 32,
		),
		'iconMarginBottom' => array(
			'type'    => 'number',
			'default' => 32,
		),
		'titleColor' => array(
			'type'    => 'string',
			'default' => '#393D4F',
		),
		'titleFontSize' => array(
			'type'    => 'number',
			'default' => 18,
		),
		'titleFontSizeMobile' => array(
			'type'    => 'number',
			'default' => 16,
		),
		'titleLineHeight' => array(
			'type'    => 'number',
			'default' => 1.56,
		),
		'titleMarginBottom' => array(
			'type'    => 'number',
			'default' => 24,
		),
		'textColor' => array(
			'type'    => 'string',
			'default' => '#5F5B54',
		),
		'textFontSize' => array(
			'type'    => 'number',
			'default' => 16,
		),
		'textFontSizeMobile' => array(
			'type'    => 'number',
			'default' => 15,
		),
		'textLineHeight' => array(
			'type'    => 'number',
			'default' => 1.5,
		),
		'textMarginBottom' => array(
			'type'    => 'number',
			'default' => 0,
		),
		'showButtons' => array(
			'type'    => 'boolean',
			'default' => false,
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

new Cards();
