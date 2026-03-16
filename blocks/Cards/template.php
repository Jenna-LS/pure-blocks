<?php
/**
 * Cards block template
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

$align = $attributes['align'] ?? 'left';
$columns = $attributes['columns'] ?? 3;
$gap = $attributes['gap'] ?? 20;
$mobile_gap = $attributes['mobileGap'] ?? 20;
$type = $attributes['type'] ?? 'default';
$show_icons = ! empty( $attributes['showIcons'] );
$wide_icons = ! empty( $attributes['wideIcons'] );
$show_buttons = ! empty( $attributes['showButtons'] );

$block_style = '--pb-cards-columns: ' . esc_attr( $columns ) . ';';
$block_style .= ' --pb-cards-gap: ' . esc_attr( $gap ) . 'px;';
$block_style .= ' --pb-cards-gap-mobile: ' . esc_attr( $mobile_gap ) . 'px;';
$block_style .= ' --pb-card-icon-size: ' . esc_attr( $attributes['iconSize'] ?? 48 ) . 'px;';
$block_style .= ' --pb-card-icon-gap: ' . esc_attr( $attributes['iconGap'] ?? 32 ) . 'px;';
$block_style .= ' --pb-card-icon-margin-bottom: ' . esc_attr( $attributes['iconMarginBottom'] ?? 32 ) . 'px;';
$block_style .= ' --pb-card-title-color: ' . esc_attr( $attributes['titleColor'] ?? '#393D4F' ) . ';';
$block_style .= ' --pb-card-title-size: ' . esc_attr( $attributes['titleFontSize'] ?? 18 ) . 'px;';
$block_style .= ' --pb-card-title-size-mobile: ' . esc_attr( $attributes['titleFontSizeMobile'] ?? 16 ) . 'px;';
$block_style .= ' --pb-card-title-line-height: ' . esc_attr( $attributes['titleLineHeight'] ?? 1.56 ) . ';';
$block_style .= ' --pb-card-title-margin-bottom: ' . esc_attr( $attributes['titleMarginBottom'] ?? 24 ) . 'px;';
$block_style .= ' --pb-card-text-color: ' . esc_attr( $attributes['textColor'] ?? '#5F5B54' ) . ';';
$block_style .= ' --pb-card-text-size: ' . esc_attr( $attributes['textFontSize'] ?? 16 ) . 'px;';
$block_style .= ' --pb-card-text-size-mobile: ' . esc_attr( $attributes['textFontSizeMobile'] ?? 15 ) . 'px;';
$block_style .= ' --pb-card-text-line-height: ' . esc_attr( $attributes['textLineHeight'] ?? 1.5 ) . ';';
$block_style .= ' --pb-card-text-margin-bottom: ' . esc_attr( $attributes['textMarginBottom'] ?? 0 ) . 'px;';
$block_style .= ' --pb-card-custom-padding-vertical: ' . esc_attr( $attributes['customPaddingVertical'] ?? 40 ) . 'px;';
$block_style .= ' --pb-card-custom-padding-horizontal: ' . esc_attr( $attributes['customPaddingHorizontal'] ?? 40 ) . 'px;';
$block_style .= ' --pb-card-custom-padding-vertical-mobile: ' . esc_attr( $attributes['customPaddingVerticalMobile'] ?? 20 ) . 'px;';
$block_style .= ' --pb-card-custom-padding-horizontal-mobile: ' . esc_attr( $attributes['customPaddingHorizontalMobile'] ?? 20 ) . 'px;';

if ( null !== ( $attributes['marginTop'] ?? null ) ) {
	$block_style .= ' --pb-cards-margin-top: ' . esc_attr( $attributes['marginTop'] ) . 'px;';
}
if ( null !== ( $attributes['marginBottom'] ?? null ) ) {
	$block_style .= ' --pb-cards-margin-bottom: ' . esc_attr( $attributes['marginBottom'] ) . 'px;';
}
if ( null !== ( $attributes['marginTopMobile'] ?? null ) ) {
	$block_style .= ' --pb-cards-margin-top-mobile: ' . esc_attr( $attributes['marginTopMobile'] ) . 'px;';
}
if ( null !== ( $attributes['marginBottomMobile'] ?? null ) ) {
	$block_style .= ' --pb-cards-margin-bottom-mobile: ' . esc_attr( $attributes['marginBottomMobile'] ) . 'px;';
}

$wrapper_classes = array( 'pb-cards' );
if ( 'center' === $align ) {
	$wrapper_classes[] = 'pb-cards--centered';
}

$card_classes = array( 'pb-card' );
if ( 'compact' === $type ) {
	$card_classes[] = 'pb-card--compact';
} elseif ( 'large' === $type ) {
	$card_classes[] = 'pb-card--large';
} elseif ( 'custom' === $type ) {
	$card_classes[] = 'pb-card--custom';
}

$allowed_button_html = array(
	'br'     => array(),
	'span'   => array( 'class' => array() ),
	'i'      => array( 'class' => array() ),
	'em'     => array(),
	'strong' => array(),
);
?>

<div class="<?php echo esc_attr( trim( 'pb-cards-block' . ( $block_class_name ? ' ' . $block_class_name : '' ) ) ); ?>" <?php echo $block_id ? 'id="' . esc_attr( $block_id ) . '"' : ''; ?> style="<?php echo esc_attr( $block_style ); ?>">
	<div class="<?php echo esc_attr( implode( ' ', $wrapper_classes ) ); ?>">
		<?php foreach ( $items as $item ) :
			if ( ! is_array( $item ) ) {
				continue;
			}

			$title = $item['title'] ?? '';
			$text = $item['text'] ?? '';
			$icons = $item['icons'] ?? array();
			?>
			<div class="<?php echo esc_attr( implode( ' ', $card_classes ) ); ?>">
				<?php if ( $show_icons && ! empty( $icons ) ) : ?>
					<div class="pb-card__icons<?php echo $wide_icons ? ' pb-card__icons--wide' : ''; ?>">
						<?php foreach ( $icons as $icon ) :
							$icon_url = ! empty( $icon['url'] ) ? esc_url( $icon['url'] ) : '';
							$icon_alt = ! empty( $icon['alt'] ) ? esc_attr( $icon['alt'] ) : '';
							if ( ! $icon_url ) {
								continue;
							}
							?>
							<img class="pb-card__icon-image" src="<?php echo $icon_url; ?>" alt="<?php echo $icon_alt; ?>">
						<?php endforeach; ?>
					</div>
				<?php endif; ?>

				<?php if ( $title ) : ?>
					<div class="pb-card__title"><?php echo esc_html( $title ); ?></div>
				<?php endif; ?>

				<?php if ( $text ) : ?>
					<div class="pb-card__text"><?php echo esc_html( $text ); ?></div>
				<?php endif; ?>

				<?php if ( $show_buttons && ! empty( $item['buttonTextHtml'] ) ) :
					$button_classes = trim( ( $item['buttonStyle'] ?? 'btn' ) . ( ! empty( $item['buttonArrow'] ) ? ' btn-arrow' : '' ) );
					$rel_values = array();
					if ( ! empty( $item['buttonNewTab'] ) && ! empty( $item['buttonNoOpener'] ) ) {
						$rel_values[] = 'noopener';
					}
					if ( ! empty( $item['buttonNoFollow'] ) ) {
						$rel_values[] = 'nofollow';
					}
					if ( ! empty( $item['buttonSponsored'] ) ) {
						$rel_values[] = 'sponsored';
					}
					if ( ! empty( $item['buttonNoReferrer'] ) ) {
						$rel_values[] = 'noreferrer';
					}
					$rel = implode( ' ', array_unique( $rel_values ) );
					?>
					<a
						class="<?php echo esc_attr( $button_classes ); ?>"
						href="<?php echo ! empty( $item['buttonUrl'] ) ? esc_url( $item['buttonUrl'] ) : '#'; ?>"
						<?php echo ! empty( $item['buttonNewTab'] ) ? 'target="_blank"' : ''; ?>
						<?php echo $rel ? 'rel="' . esc_attr( $rel ) . '"' : ''; ?>
					>
						<span class="pb-card__button-text"><?php echo wp_kses( $item['buttonTextHtml'], $allowed_button_html ); ?></span>
					</a>
				<?php endif; ?>
			</div>
		<?php endforeach; ?>
	</div>
</div>
