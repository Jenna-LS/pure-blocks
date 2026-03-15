<?php
/**
 * Autoloader for PureBlocks
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

require_once PURE_BLOCKS_DIR . 'inc/Block.php';

foreach ( glob( PURE_BLOCKS_DIR . 'blocks/*/*.php' ) as $block_file ) {
    if ( 'template.php' === basename( $block_file ) ) {
        continue;
    }

    if ( 'frontend.php' === basename( $block_file ) ) {
        continue;
    }

    require_once $block_file;
}
