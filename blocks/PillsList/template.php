<?php
/**
 * Pills List block template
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

$gap = $attributes['gap'] ?? 8;
$mobile_gap = $attributes['mobileGap'] ?? 8;
$use_shared_icon = ! empty( $attributes['useSharedIcon'] );
$shared_icon_url = ! empty( $attributes['sharedIconUrl'] ) ? esc_url( $attributes['sharedIconUrl'] ) : '';
$shared_icon_alt = ! empty( $attributes['sharedIconAlt'] ) ? esc_attr( $attributes['sharedIconAlt'] ) : '';
$item_background_color = $attributes['itemBackgroundColor'] ?? '#ffffff';
$item_border_color = $attributes['itemBorderColor'] ?? 'transparent';
$margin_top = $attributes['marginTop'] ?? null;
$margin_bottom = $attributes['marginBottom'] ?? null;
$margin_top_mobile = $attributes['marginTopMobile'] ?? null;
$margin_bottom_mobile = $attributes['marginBottomMobile'] ?? null;

$block_style = '--pb-pills-list-gap: ' . esc_attr( $gap ) . 'px;';
$block_style .= ' --pb-pills-list-item-bg: ' . esc_attr( $item_background_color ) . ';';
$block_style .= ' --pb-pills-list-item-border: ' . esc_attr( $item_border_color ) . ';';

if ( null !== $mobile_gap ) {
	$block_style .= ' --pb-pills-list-gap-mobile: ' . esc_attr( $mobile_gap ) . 'px;';
}

if ( null !== $margin_top ) {
	$block_style .= ' --pb-pills-list-margin-top: ' . esc_attr( $margin_top ) . 'px;';
}

if ( null !== $margin_bottom ) {
	$block_style .= ' --pb-pills-list-margin-bottom: ' . esc_attr( $margin_bottom ) . 'px;';
}

if ( null !== $margin_top_mobile ) {
	$block_style .= ' --pb-pills-list-margin-top-mobile: ' . esc_attr( $margin_top_mobile ) . 'px;';
}

if ( null !== $margin_bottom_mobile ) {
	$block_style .= ' --pb-pills-list-margin-bottom-mobile: ' . esc_attr( $margin_bottom_mobile ) . 'px;';
}
?>

<div class="<?php echo esc_attr( trim( 'pb-pills-list' . ( $block_class_name ? ' ' . $block_class_name : '' ) ) ); ?>" <?php echo $block_id ? 'id="' . esc_attr( $block_id ) . '"' : ''; ?> style="<?php echo esc_attr( $block_style ); ?>">
	<div class="pb-pills-list__items">
		<?php foreach ( $items as $item ) :
			if ( ! is_array( $item ) ) {
				continue;
			}

			$text = $item['text'] ?? '';
			$icon_url = $use_shared_icon
				? $shared_icon_url
				: ( ! empty( $item['iconUrl'] ) ? esc_url( $item['iconUrl'] ) : '' );
			$icon_alt = $use_shared_icon
				? $shared_icon_alt
				: ( ! empty( $item['iconAlt'] ) ? esc_attr( $item['iconAlt'] ) : '' );
			?>
			<div class="pb-pills-list__item">
				<?php if ( $icon_url ) : ?>
					<img class="pb-pills-list__icon" src="<?php echo $icon_url; ?>" alt="<?php echo $icon_alt; ?>">
				<?php endif; ?>
				<?php if ( $text ) : ?>
					<span class="pb-pills-list__text"><?php echo esc_html( $text ); ?></span>
				<?php endif; ?>
			</div>
		<?php endforeach; ?>
	</div>
</div>
