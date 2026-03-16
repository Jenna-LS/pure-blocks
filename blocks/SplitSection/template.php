<?php
/**
 * Split Section template
 *
 * @var array $context
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$attributes       = $context['attributes'] ?? array();
$content          = $context['content'] ?? '';
$block_id         = ! empty( $attributes['anchor'] ) ? sanitize_title( $attributes['anchor'] ) : '';
$block_class_name = ! empty( $attributes['className'] ) ? sanitize_text_field( $attributes['className'] ) : '';

if ( '' === trim( $content ) ) {
	return;
}

$block_style  = '--pb-split-section-left-bg: ' . esc_attr( $attributes['leftBackgroundColor'] ?? '#fafaf8' ) . ';';
$block_style .= ' --pb-split-section-right-bg: ' . esc_attr( $attributes['rightBackgroundColor'] ?? '#eef8df' ) . ';';

if ( null !== ( $attributes['marginTop'] ?? null ) ) {
	$block_style .= ' --pb-split-section-margin-top: ' . esc_attr( $attributes['marginTop'] ) . 'px;';
}

if ( null !== ( $attributes['marginBottom'] ?? null ) ) {
	$block_style .= ' --pb-split-section-margin-bottom: ' . esc_attr( $attributes['marginBottom'] ) . 'px;';
}

if ( null !== ( $attributes['marginTopMobile'] ?? null ) ) {
	$block_style .= ' --pb-split-section-margin-top-mobile: ' . esc_attr( $attributes['marginTopMobile'] ) . 'px;';
}

if ( null !== ( $attributes['marginBottomMobile'] ?? null ) ) {
	$block_style .= ' --pb-split-section-margin-bottom-mobile: ' . esc_attr( $attributes['marginBottomMobile'] ) . 'px;';
}
?>

<section class="<?php echo esc_attr( trim( 'pb-split-section' . ( $block_class_name ? ' ' . $block_class_name : '' ) ) ); ?>" <?php echo $block_id ? 'id="' . esc_attr( $block_id ) . '"' : ''; ?> style="<?php echo esc_attr( trim( $block_style ) ); ?>">
	<div class="container pb-split-section__grid">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	</div>
</section>
