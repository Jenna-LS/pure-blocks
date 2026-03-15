<?php
/**
 * Numbered cards block template
 *
 * @var array $context
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$attributes = $context['attributes'] ?? array();
$block_id = ! empty( $attributes['anchor'] ) ? sanitize_title( $attributes['anchor'] ) : '';
$block_class_name = ! empty( $attributes['className'] ) ? sanitize_text_field( $attributes['className'] ) : '';
$items = $attributes['items'] ?? array();

if ( empty( $items ) ) {
	return;
}

$layout = $attributes['layout'] ?? 'stack';
$numbering_mode = $attributes['numberingMode'] ?? 'auto';
$number_start = $attributes['numberStart'] ?? 1;
$number_color = $attributes['numberColor'] ?? 'default';
$gap = $attributes['gap'] ?? 16;
$mobile_gap = $attributes['mobileGap'] ?? null;
$padding_top = $attributes['paddingTop'] ?? 0;
$padding_bottom = $attributes['paddingBottom'] ?? 0;
$padding_top_mobile = $attributes['paddingTopMobile'] ?? null;
$padding_bottom_mobile = $attributes['paddingBottomMobile'] ?? null;

$block_style = '--pb-numbered-cards-padding-top: ' . esc_attr( $padding_top ) . 'px;';
$block_style .= ' --pb-numbered-cards-padding-bottom: ' . esc_attr( $padding_bottom ) . 'px;';

if ( null !== $padding_top_mobile ) {
	$block_style .= ' --pb-numbered-cards-padding-top-mobile: ' . esc_attr( $padding_top_mobile ) . 'px;';
}

if ( null !== $padding_bottom_mobile ) {
	$block_style .= ' --pb-numbered-cards-padding-bottom-mobile: ' . esc_attr( $padding_bottom_mobile ) . 'px;';
}

$container_style = '--pb-numbered-cards-gap: ' . esc_attr( $gap ) . 'px;';

if ( null !== $mobile_gap ) {
	$container_style .= ' --pb-numbered-cards-mobile-gap: ' . esc_attr( $mobile_gap ) . 'px;';
}

$container_classes = array(
	'pb-numbered-cards',
);

if ( 'grid' === $layout ) {
	$container_classes[] = 'pb-numbered-cards--grid';
}
?>

<div class="<?php echo esc_attr( trim( 'pb-numbered-cards-block' . ( $block_class_name ? ' ' . $block_class_name : '' ) ) ); ?>" <?php echo $block_id ? 'id="' . esc_attr( $block_id ) . '"' : ''; ?> style="<?php echo esc_attr( $block_style ); ?>">
	<div class="<?php echo esc_attr( implode( ' ', $container_classes ) ); ?>" style="<?php echo esc_attr( $container_style ); ?>">
		<?php foreach ( $items as $index => $item ) :
			if ( ! is_array( $item ) ) {
				continue;
			}

			$title = $item['title'] ?? '';
			$text = $item['text'] ?? '';
			$icon_url = ! empty( $item['iconUrl'] ) ? esc_url( $item['iconUrl'] ) : '';
			$icon_alt = ! empty( $item['iconAlt'] ) ? esc_attr( $item['iconAlt'] ) : '';
			$number = 'manual' === $numbering_mode ? ( $item['number'] ?? '' ) : str_pad( (string) ( (int) $number_start + $index ), 2, '0', STR_PAD_LEFT );
			$number_classes = array( 'pb-numbered-card__number' );

			if ( 'blue' === $number_color ) {
				$number_classes[] = 'pb-numbered-card__number--blue';
			}
			?>
			<div class="pb-numbered-card">
				<div class="<?php echo esc_attr( implode( ' ', $number_classes ) ); ?>"><?php echo esc_html( $number ); ?></div>
				<div class="pb-numbered-card__heading">
					<div class="pb-numbered-card__title"><?php echo esc_html( $title ); ?></div>
					<?php if ( $icon_url ) : ?>
						<img class="pb-numbered-card__heading-icon" src="<?php echo $icon_url; ?>" alt="<?php echo $icon_alt; ?>">
					<?php endif; ?>
				</div>
				<?php if ( $text ) : ?>
					<div class="pb-numbered-card__text"><?php echo esc_html( $text ); ?></div>
				<?php endif; ?>
			</div>
		<?php endforeach; ?>
	</div>
</div>
