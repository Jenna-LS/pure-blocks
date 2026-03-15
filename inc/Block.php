<?php
/**
 * Base Block Class for Gutenberg Blocks
 *
 * @package PureBlocks
 */

namespace PureBlocks\Blocks;

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

abstract class Block {

    /**
     * Block name (without prefix)
     */
    protected $block_name;

    /**
     * Block namespace
     */
    protected $namespace = 'pure-blocks';

    /**
     * Block directory path
     */
    protected $block_dir;

    /**
     * Block directory URL
     */
    protected $block_url;

    /**
     * Block attributes
     */
    protected $attributes = array();

    /**
     * Script dependencies
     */
    protected $script_dependencies = array(
        'wp-blocks',
        'wp-element',
        'wp-editor',
        'wp-block-editor',
        'wp-components',
        'wp-i18n',
        'wp-data',
        'wp-media-utils',
    );

    /**
     * Editor style dependencies
     */
    protected $editor_style_dependencies = array(
        'wp-edit-blocks',
    );

    /**
     * Frontend style dependencies
     */
    protected $style_dependencies = array();

    /**
     * Frontend script dependencies
     */
    protected $frontend_script_dependencies = array();

    /**
     * Block version
     */
    protected $version = PURE_BLOCKS_VERSION;

    /**
     * Block supports
     */
    protected $supports = array(
        'anchor'    => true,
        'className' => true,
    );

    public function __construct() {
        $this->setup_paths();
        $this->init();
    }

    protected function setup_paths() {
        $class_name = get_class( $this );
        $class_parts = explode( '\\', $class_name );
        $dir_name = end( $class_parts );

        if ( empty( $this->block_name ) ) {
            $block_name = preg_replace( '/([a-z])([A-Z])/', '$1-$2', $dir_name );
            $block_name = strtolower( $block_name );
            $this->block_name = $block_name;
        }

        $this->block_dir = PURE_BLOCKS_DIR . 'blocks/' . $dir_name;
        $this->block_url = PURE_BLOCKS_URL . 'blocks/' . $dir_name;
    }

    public function init() {
        add_action( 'init', array( $this, 'register' ) );
    }

    public function register() {
        if ( ! function_exists( 'register_block_type' ) ) {
            return;
        }

        $this->register_assets();

        $block_config = array(
            'editor_script'   => $this->get_handle( 'editor' ),
            'editor_style'    => $this->get_handle( 'editor-style' ),
            'style'           => $this->get_handle( 'style' ),
            'render_callback' => array( $this, 'render' ),
            'attributes'      => $this->get_attributes(),
            'supports'        => $this->get_supports(),
        );

        register_block_type( $this->get_block_type(), $block_config );
    }

    protected function register_assets() {
        $js_file = $this->get_editor_script_path();
        if ( $js_file ) {
            wp_register_script(
                $this->get_handle( 'editor' ),
                $this->get_editor_script_url(),
                $this->get_script_dependencies(),
                $this->get_asset_version( $js_file ),
                true
            );
        }

        $editor_css = $this->block_dir . '/editor.css';
        if ( file_exists( $editor_css ) ) {
            wp_register_style(
                $this->get_handle( 'editor-style' ),
                $this->block_url . '/editor.css',
                $this->get_editor_style_dependencies(),
                $this->get_asset_version( $editor_css )
            );
        }

        $style_css = $this->block_dir . '/style.css';
        if ( file_exists( $style_css ) ) {
            wp_register_style(
                $this->get_handle( 'style' ),
                $this->block_url . '/style.css',
                $this->get_style_dependencies(),
                $this->get_asset_version( $style_css )
            );
        }

        $frontend_js = $this->block_dir . '/frontend.js';
        if ( file_exists( $frontend_js ) ) {
            wp_register_script(
                $this->get_handle( 'frontend' ),
                $this->block_url . '/frontend.js',
                $this->get_frontend_script_dependencies(),
                $this->get_asset_version( $frontend_js ),
                true
            );
        }
    }

    protected function get_editor_script_path() {
        $build_path = PURE_BLOCKS_DIR . 'build/blocks/' . $this->block_name . '.js';
        if ( file_exists( $build_path ) ) {
            return $build_path;
        }

        $src_path = $this->block_dir . '/block.js';
        if ( file_exists( $src_path ) ) {
            return $src_path;
        }

        return '';
    }

    protected function get_editor_script_url() {
        $build_path = PURE_BLOCKS_DIR . 'build/blocks/' . $this->block_name . '.js';
        if ( file_exists( $build_path ) ) {
            return PURE_BLOCKS_URL . 'build/blocks/' . $this->block_name . '.js';
        }

        return $this->block_url . '/block.js';
    }

    protected function get_script_dependencies() {
        return $this->script_dependencies;
    }

    protected function get_editor_style_dependencies() {
        return $this->editor_style_dependencies;
    }

    protected function get_style_dependencies() {
        return $this->style_dependencies;
    }

    protected function get_handle( $type = 'editor' ) {
        return $this->namespace . '-' . $this->block_name . '-block-' . $type;
    }

    protected function get_block_type() {
        return $this->namespace . '/' . $this->block_name;
    }

    protected function get_attributes() {
        return $this->attributes;
    }

    protected function get_supports() {
        return $this->supports;
    }

    public function render( $attributes, $content = '' ) {
        $template_file = $this->block_dir . '/template.php';
        if ( ! file_exists( $template_file ) ) {
            return '';
        }

        $this->enqueue_frontend_script();

        $context = $this->prepare_template_data( $attributes, $content );

        ob_start();
        include $template_file;
        return ob_get_clean();
    }

    protected function prepare_template_data( $attributes, $content = '' ) {
        return array(
            'attributes' => $attributes,
            'content' => $content,
        );
    }

    protected function get_attribute( $attributes, $key, $default = '' ) {
        return ! empty( $attributes[ $key ] ) ? $attributes[ $key ] : $default;
    }

    protected function enqueue_frontend_script() {
        if ( is_admin() ) {
            return;
        }

        $handle = $this->get_handle( 'frontend' );
        if ( ! wp_script_is( $handle, 'registered' ) ) {
            return;
        }

        wp_enqueue_script( $handle );

        $localize_data = $this->get_frontend_script_data();
        if ( ! empty( $localize_data ) ) {
            wp_localize_script(
                $handle,
                $this->get_frontend_script_object_name(),
                $localize_data
            );
        }
    }

    protected function get_asset_version( $path ) {
        if ( file_exists( $path ) ) {
            return filemtime( $path );
        }

        return $this->version;
    }

    protected function get_frontend_script_dependencies() {
        return $this->frontend_script_dependencies;
    }

    protected function get_frontend_script_data() {
        return array();
    }

    protected function get_frontend_script_object_name() {
        $parts = explode( '-', $this->block_name );
        $parts = array_map( 'ucfirst', $parts );
        return 'pureBlocks' . implode( '', $parts );
    }
}
