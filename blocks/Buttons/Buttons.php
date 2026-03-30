<?php
/**
 * Buttons Block
 *
 * @package PureBlocks
 */

namespace PureBlocks\Blocks;

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class Buttons extends Block {
    protected $attributes = array(
        'anchor' => array(
            'type' => 'string',
        ),
        'buttons' => array(
            'type' => 'array',
            'default' => array(
                array(
                    'textHtml' => 'Button',
                    'url' => '',
                    'openInNewTab' => false,
                    'relNoFollow' => false,
                    'relSponsored' => false,
                    'relNoOpener' => true,
                    'relNoReferrer' => false,
                    'iconId' => 0,
                    'iconUrl' => '',
                    'iconAlt' => '',
                    'showArrow' => false,
                    'styleVariant' => 'btn',
                    'buttonId' => '',
                    'buttonClassName' => '',
                    'buttonWidth' => null,
                ),
            ),
        ),
        'alignment' => array(
            'type' => 'string',
            'default' => 'left',
        ),
        'mobileAlignment' => array(
            'type' => 'string',
            'default' => '',
        ),
        'direction' => array(
            'type' => 'string',
            'default' => 'row',
        ),
        'mobileDirection' => array(
            'type' => 'string',
            'default' => '',
        ),
        'gap' => array(
            'type' => 'number',
            'default' => 16,
        ),
        'mobileGap' => array(
            'type' => 'number',
            'default' => null,
        ),
        'paddingTop' => array(
            'type' => 'number',
            'default' => 0,
        ),
        'paddingBottom' => array(
            'type' => 'number',
            'default' => 0,
        ),
        'paddingTopMobile' => array(
            'type' => 'number',
            'default' => null,
        ),
        'paddingBottomMobile' => array(
            'type' => 'number',
            'default' => null,
        ),
    );

    protected function prepare_template_data( $attributes, $content = '' ) {
        return array(
            'attributes' => $attributes,
            'content' => $content,
        );
    }
}

new Buttons();
