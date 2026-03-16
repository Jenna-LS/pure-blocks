<?php
/**
 * Book CTA Card template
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

$image_url = $attributes['imageUrl'] ?? '';
$image_alt = $attributes['imageAlt'] ?? '';
$left_mode = $attributes['leftMode'] ?? 'default';
$overline  = $attributes['overline'] ?? '';
$title     = $attributes['title'] ?? '';

if ( '' === trim( $content ) && '' === trim( $title ) && '' === trim( $overline ) && empty( $image_url ) ) {
	return;
}

$allowed_html = array(
	'br' => array(),
);

$block_style  = '--pb-book-cta-card-left-bg: ' . esc_attr( $attributes['leftBackgroundColor'] ?? '#fcfcfc' ) . ';';

if ( null !== ( $attributes['marginTop'] ?? null ) ) {
	$block_style .= ' --pb-book-cta-card-margin-top: ' . esc_attr( $attributes['marginTop'] ) . 'px;';
}

if ( null !== ( $attributes['marginBottom'] ?? null ) ) {
	$block_style .= ' --pb-book-cta-card-margin-bottom: ' . esc_attr( $attributes['marginBottom'] ) . 'px;';
}

if ( null !== ( $attributes['marginTopMobile'] ?? null ) ) {
	$block_style .= ' --pb-book-cta-card-margin-top-mobile: ' . esc_attr( $attributes['marginTopMobile'] ) . 'px;';
}

if ( null !== ( $attributes['marginBottomMobile'] ?? null ) ) {
	$block_style .= ' --pb-book-cta-card-margin-bottom-mobile: ' . esc_attr( $attributes['marginBottomMobile'] ) . 'px;';
}
?>

<div class="<?php echo esc_attr( trim( 'pb-book-cta-card' . ( $block_class_name ? ' ' . $block_class_name : '' ) ) ); ?>" <?php echo $block_id ? 'id="' . esc_attr( $block_id ) . '"' : ''; ?> style="<?php echo esc_attr( trim( $block_style ) ); ?>">
	<div class="pb-book-cta-card__left<?php echo 'cover' === $left_mode ? ' pb-book-cta-card__left--cover' : ''; ?>">
		<?php if ( ! empty( $image_url ) ) : ?>
			<img src="<?php echo esc_url( $image_url ); ?>" alt="<?php echo esc_attr( $image_alt ); ?>">
		<?php endif; ?>
	</div>
	<div class="pb-book-cta-card__right">
		<?php if ( $overline ) : ?>
			<div class="pb-book-cta-card__overline"><?php echo wp_kses( $overline, $allowed_html ); ?></div>
		<?php endif; ?>
		<?php if ( $title ) : ?>
			<h2 class="pb-book-cta-card__title"><?php echo wp_kses( $title, $allowed_html ); ?></h2>
		<?php endif; ?>
		<div class="pb-book-cta-card__body">
			<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</div>
	</div>
</div>
