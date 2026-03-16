<?php
/**
 * Plugin Name: PureBlocks
 * Description: A custom Gutenberg block library for editorial and marketing layouts.
 * Version: 0.1.0
 * Author: PureBlocks by EvgeniiaP
 * Text Domain: pure-blocks
 * Domain Path: /languages
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

define( 'PURE_BLOCKS_VERSION', '0.1.0' );
define( 'PURE_BLOCKS_DIR', plugin_dir_path( __FILE__ ) );
define( 'PURE_BLOCKS_URL', plugin_dir_url( __FILE__ ) );
define( 'PURE_BLOCKS_TEXTDOMAIN', 'pure-blocks' );

function pure_blocks_log( $message ) {
    if ( ! defined( 'WP_DEBUG' ) || ! WP_DEBUG ) {
        return;
    }

    $line = '[' . gmdate( 'c' ) . '] ' . $message . "\n";
    error_log( $line );
}

function pure_blocks_load_textdomain() {
    load_plugin_textdomain( PURE_BLOCKS_TEXTDOMAIN, false, dirname( plugin_basename( __FILE__ ) ) . '/languages' );
}
add_action( 'init', 'pure_blocks_load_textdomain' );

function pure_blocks_register_block_category( $categories ) {
    $pure_blocks_category = array(
        'slug'  => 'pure-blocks',
        'title' => __( 'Pure Blocks', PURE_BLOCKS_TEXTDOMAIN ),
        'icon'  => null,
    );

    foreach ( $categories as $category ) {
        if ( isset( $category['slug'] ) && 'pure-blocks' === $category['slug'] ) {
            return $categories;
        }
    }

    return array_merge(
        array( $pure_blocks_category ),
        $categories
    );
}
add_filter( 'block_categories_all', 'pure_blocks_register_block_category' );

function pure_blocks_get_asset_metadata( $asset_file ) {
    if ( file_exists( $asset_file ) ) {
        return include $asset_file;
    }

    return array(
        'dependencies' => array(),
        'version'      => PURE_BLOCKS_VERSION,
    );
}

function pure_blocks_enqueue_extension_editor_assets() {
    $script_files = glob( PURE_BLOCKS_DIR . 'build/extensions/*.js' );
    $style_file  = PURE_BLOCKS_DIR . 'assets/css/admin/extensions.css';

    if ( $script_files ) {
        foreach ( $script_files as $script_file ) {
            $basename = basename( $script_file, '.js' );
            $asset_file = PURE_BLOCKS_DIR . 'build/extensions/' . $basename . '.asset.php';
            $asset = pure_blocks_get_asset_metadata( $asset_file );

            wp_enqueue_script(
                'pure-blocks-extension-' . sanitize_key( $basename ),
                PURE_BLOCKS_URL . 'build/extensions/' . $basename . '.js',
                $asset['dependencies'] ?? array(),
                $asset['version'] ?? filemtime( $script_file ),
                true
            );
        }
    }

    if ( file_exists( $style_file ) ) {
        wp_enqueue_style(
            'pure-blocks-core-typography-spacing-editor',
            PURE_BLOCKS_URL . 'assets/css/admin/extensions.css',
            array( 'wp-components' ),
            filemtime( $style_file )
        );
    }
}
add_action( 'enqueue_block_editor_assets', 'pure_blocks_enqueue_extension_editor_assets' );

function pure_blocks_enqueue_core_text_extensions_style() {
    $style_file = PURE_BLOCKS_DIR . 'assets/css/extensions.css';

    if ( ! file_exists( $style_file ) ) {
        return;
    }

    wp_enqueue_style(
        'pure-blocks-extensions',
        PURE_BLOCKS_URL . 'assets/css/extensions.css',
        array(),
        filemtime( $style_file )
    );
}
add_action( 'enqueue_block_assets', 'pure_blocks_enqueue_core_text_extensions_style' );

require_once PURE_BLOCKS_DIR . 'inc/autoload.php';
