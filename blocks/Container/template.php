<?php
/**
 * Container block template
 *
 * @var array $context
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$attributes = $context['attributes'] ?? array();
$content = $context['content'] ?? '';
$block_id = ! empty( $attributes['anchor'] ) ? sanitize_title( $attributes['anchor'] ) : '';
$block_class_name = ! empty( $attributes['className'] ) ? sanitize_text_field( $attributes['className'] ) : '';

if ( '' === trim( $content ) ) {
	return;
}

$tag_name = 'section';

$background_type = $attributes['backgroundType'] ?? 'none';
$background_color = $attributes['backgroundColor'] ?? '';
$background_image_url = $attributes['backgroundImageUrl'] ?? '';
$background_overlay_color = $attributes['backgroundOverlayColor'] ?? '';
$container_width = $attributes['containerWidth'] ?? 'theme';
$container_width_mobile = $attributes['containerWidthMobile'] ?? 'inherit';
$custom_width = $attributes['customWidth'] ?? null;
$custom_width_mobile = $attributes['customWidthMobile'] ?? 360;
$alignment = $attributes['alignment'] ?? 'left';
$mobile_alignment = $attributes['mobileAlignment'] ?? '';
$height_mode = $attributes['heightMode'] ?? 'auto';
$mobile_height_mode = $attributes['mobileHeightMode'] ?? 'inherit';
$custom_height = $attributes['customHeight'] ?? null;
$custom_height_mobile = $attributes['customHeightMobile'] ?? null;
$padding_top = $attributes['paddingTop'] ?? 0;
$padding_bottom = $attributes['paddingBottom'] ?? 0;
$padding_top_mobile = $attributes['paddingTopMobile'] ?? null;
$padding_bottom_mobile = $attributes['paddingBottomMobile'] ?? null;

$block_classes = array( 'pb-container' );
$block_classes[] = 'pb-container--height-' . sanitize_html_class( $height_mode );

if ( 'color' === $background_type && $background_color ) {
	$block_classes[] = 'pb-container--background-color';
}

if ( 'image' === $background_type && $background_image_url ) {
	$block_classes[] = 'pb-container--background-image';

	if ( $background_overlay_color ) {
		$block_classes[] = 'pb-container--has-overlay';
	}
}

if ( $block_class_name ) {
	$block_classes[] = $block_class_name;
}

if ( 'inherit' !== $mobile_height_mode ) {
	$block_classes[] = 'pb-container--height-mobile-' . sanitize_html_class( $mobile_height_mode );
}

$shell_classes = array(
	'pb-container__shell',
	'pb-container__shell--width-' . sanitize_html_class( $container_width ),
);

if ( 'inherit' !== $container_width_mobile ) {
	$shell_classes[] = 'pb-container__shell--width-mobile-' . sanitize_html_class( $container_width_mobile );
}

if ( 'theme' === $container_width ) {
	$shell_classes[] = 'container';
}

$inner_classes = array(
	'pb-container__inner',
	'pb-container__inner--align-' . sanitize_html_class( $alignment ),
);

if ( $mobile_alignment ) {
	$inner_classes[] = 'pb-container__inner--mobile-align-' . sanitize_html_class( $mobile_alignment );
}

$block_style = '--pb-container-padding-top: ' . esc_attr( $padding_top ) . 'px;';
$block_style .= ' --pb-container-padding-bottom: ' . esc_attr( $padding_bottom ) . 'px;';

if ( null !== $padding_top_mobile ) {
	$block_style .= ' --pb-container-padding-top-mobile: ' . esc_attr( $padding_top_mobile ) . 'px;';
}

if ( null !== $padding_bottom_mobile ) {
	$block_style .= ' --pb-container-padding-bottom-mobile: ' . esc_attr( $padding_bottom_mobile ) . 'px;';
}

if ( 'color' === $background_type && $background_color ) {
	$block_style .= ' --pb-container-background-color: ' . esc_attr( $background_color ) . ';';
}

if ( 'image' === $background_type && $background_image_url ) {
	$block_style .= ' --pb-container-background-image: url(' . esc_url( $background_image_url ) . ');';
}

if ( 'image' === $background_type && $background_overlay_color ) {
	$block_style .= ' --pb-container-overlay-color: ' . esc_attr( $background_overlay_color ) . ';';
}

if ( 'custom' === $container_width && null !== $custom_width ) {
	$block_style .= ' --pb-container-custom-width: ' . esc_attr( $custom_width ) . 'px;';
}

if ( 'custom' === $container_width_mobile ) {
	$block_style .= ' --pb-container-custom-width-mobile: ' . esc_attr( $custom_width_mobile ) . 'px;';
}

if ( 'custom' === $height_mode && null !== $custom_height ) {
	$block_style .= ' --pb-container-custom-height: ' . esc_attr( $custom_height ) . 'px;';
}

if ( 'custom' === $mobile_height_mode && null !== $custom_height_mobile ) {
	$block_style .= ' --pb-container-custom-height-mobile: ' . esc_attr( $custom_height_mobile ) . 'px;';
}

$inner_style = '--pb-container-gap: 0px;';
?>

<<?php echo esc_html( $tag_name ); ?> class="<?php echo esc_attr( implode( ' ', $block_classes ) ); ?>" <?php echo $block_id ? 'id="' . esc_attr( $block_id ) . '"' : ''; ?> style="<?php echo esc_attr( $block_style ); ?>">
	<?php if ( 'image' === $background_type && $background_image_url && $background_overlay_color ) : ?>
		<div class="pb-container__overlay" aria-hidden="true"></div>
	<?php endif; ?>
	<div class="<?php echo esc_attr( implode( ' ', $shell_classes ) ); ?>">
		<div class="<?php echo esc_attr( implode( ' ', $inner_classes ) ); ?>" style="<?php echo esc_attr( $inner_style ); ?>">
			<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</div>
	</div>
</<?php echo esc_html( $tag_name ); ?>>
