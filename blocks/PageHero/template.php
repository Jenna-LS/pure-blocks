<?php
/**
 * Page Hero block template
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
$image_url = ! empty( $attributes['imageUrl'] ) ? esc_url( $attributes['imageUrl'] ) : '';
$image_alt = ! empty( $attributes['imageAlt'] ) ? esc_attr( $attributes['imageAlt'] ) : '';
$media_mode = $attributes['mediaMode'] ?? 'cover';
$media_background_color = $attributes['mediaBackgroundColor'] ?? '#eff1f6';
$overline = $attributes['overline'] ?? '';
$title = $attributes['title'] ?? '';
$padding_top = $attributes['paddingTop'] ?? 0;
$padding_bottom = $attributes['paddingBottom'] ?? 0;
$padding_top_mobile = $attributes['paddingTopMobile'] ?? null;
$padding_bottom_mobile = $attributes['paddingBottomMobile'] ?? null;

if ( '' === $image_url && '' === trim( $overline ) && '' === trim( $title ) && '' === trim( $content ) ) {
	return;
}

$block_style = '--pb-page-hero-padding-top: ' . esc_attr( $padding_top ) . 'px;';
$block_style .= ' --pb-page-hero-padding-bottom: ' . esc_attr( $padding_bottom ) . 'px;';

if ( null !== $padding_top_mobile ) {
	$block_style .= ' --pb-page-hero-padding-top-mobile: ' . esc_attr( $padding_top_mobile ) . 'px;';
}

if ( null !== $padding_bottom_mobile ) {
	$block_style .= ' --pb-page-hero-padding-bottom-mobile: ' . esc_attr( $padding_bottom_mobile ) . 'px;';
}

if ( 'contained' === $media_mode && $media_background_color ) {
	$block_style .= ' --pb-page-hero-media-bg: ' . esc_attr( $media_background_color ) . ';';
}

$allowed_inline_breaks = array(
	'br' => array(),
);
?>

<section class="<?php echo esc_attr( trim( 'pb-page-hero' . ( $block_class_name ? ' ' . $block_class_name : '' ) ) ); ?>" <?php echo $block_id ? 'id="' . esc_attr( $block_id ) . '"' : ''; ?> style="<?php echo esc_attr( $block_style ); ?>">
	<div class="container">
		<div class="pb-page-hero__inner">
			<div class="pb-page-hero__media pb-page-hero__media--<?php echo esc_attr( $media_mode ); ?>" aria-hidden="true">
				<?php if ( $image_url ) : ?>
					<img class="pb-page-hero__image" src="<?php echo $image_url; ?>" alt="<?php echo $image_alt; ?>">
				<?php endif; ?>
			</div>
			<div class="pb-page-hero__content">
				<?php if ( $overline ) : ?>
					<div class="pb-page-hero__overline"><?php echo wp_kses( $overline, $allowed_inline_breaks ); ?></div>
				<?php endif; ?>
				<?php if ( $title ) : ?>
					<h1 class="pb-page-hero__title"><?php echo wp_kses( $title, $allowed_inline_breaks ); ?></h1>
				<?php endif; ?>
				<div class="pb-page-hero__body">
					<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				</div>
			</div>
		</div>
	</div>
</section>
