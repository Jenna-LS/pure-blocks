<?php
/**
 * Buttons block template
 *
 * @var array $context
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$attributes = $context['attributes'] ?? array();
$block_id = ! empty( $attributes['anchor'] ) ? sanitize_title( $attributes['anchor'] ) : '';
$block_class_name = ! empty( $attributes['className'] ) ? sanitize_text_field( $attributes['className'] ) : '';
$buttons = $attributes['buttons'] ?? array();
$alignment = $attributes['alignment'] ?? 'left';
$mobile_alignment = $attributes['mobileAlignment'] ?? '';
$direction = $attributes['direction'] ?? 'row';
$mobile_direction = $attributes['mobileDirection'] ?? '';
$gap = $attributes['gap'] ?? 16;
$mobile_gap = $attributes['mobileGap'] ?? null;
$padding_top = $attributes['paddingTop'] ?? 0;
$padding_bottom = $attributes['paddingBottom'] ?? 0;
$padding_top_mobile = $attributes['paddingTopMobile'] ?? null;
$padding_bottom_mobile = $attributes['paddingBottomMobile'] ?? null;

if ( empty( $buttons ) ) {
    return;
}

$container_classes = array(
    'pb-buttons',
    'pb-buttons--align-' . sanitize_html_class( $alignment ),
    'pb-buttons--direction-' . sanitize_html_class( $direction ),
);

if ( $mobile_alignment ) {
    $container_classes[] = 'pb-buttons--mobile-align-' . sanitize_html_class( $mobile_alignment );
}

if ( $mobile_direction ) {
    $container_classes[] = 'pb-buttons--mobile-direction-' . sanitize_html_class( $mobile_direction );
}

$block_style = '--pb-buttons-padding-top: ' . esc_attr( $padding_top ) . 'px;';
$block_style .= ' --pb-buttons-padding-bottom: ' . esc_attr( $padding_bottom ) . 'px;';

if ( null !== $padding_top_mobile ) {
    $block_style .= ' --pb-buttons-padding-top-mobile: ' . esc_attr( $padding_top_mobile ) . 'px;';
}

if ( null !== $padding_bottom_mobile ) {
    $block_style .= ' --pb-buttons-padding-bottom-mobile: ' . esc_attr( $padding_bottom_mobile ) . 'px;';
}

$container_style = '--pb-buttons-gap: ' . esc_attr( $gap ) . 'px;';
if ( null !== $mobile_gap ) {
    $container_style .= ' --pb-buttons-mobile-gap: ' . esc_attr( $mobile_gap ) . 'px;';
}

$allowed_html = array(
    'br'     => array(),
    'span'   => array( 'class' => array() ),
    'i'      => array( 'class' => array() ),
    'em'     => array(),
    'strong' => array(),
);
?>

<div class="<?php echo esc_attr( trim( 'pb-buttons-block' . ( $block_class_name ? ' ' . $block_class_name : '' ) ) ); ?>" <?php echo $block_id ? 'id="' . esc_attr( $block_id ) . '"' : ''; ?> style="<?php echo esc_attr( $block_style ); ?>">
    <div class="<?php echo esc_attr( implode( ' ', $container_classes ) ); ?>" style="<?php echo esc_attr( $container_style ); ?>">
        <?php foreach ( $buttons as $button ) :
            if ( ! is_array( $button ) || empty( $button['textHtml'] ) ) {
                continue;
            }

            $url = ! empty( $button['url'] ) ? esc_url( $button['url'] ) : '#';
            $style_class = ! empty( $button['styleVariant'] ) ? $button['styleVariant'] : 'btn';
            $icon_url = ! empty( $button['iconUrl'] ) ? esc_url( $button['iconUrl'] ) : '';
            $icon_alt = ! empty( $button['iconAlt'] ) ? esc_attr( $button['iconAlt'] ) : '';
            $show_arrow = ! empty( $button['showArrow'] );
            $open_in_new_tab = ! empty( $button['openInNewTab'] );
            $button_id = ! empty( $button['buttonId'] ) ? sanitize_html_class( $button['buttonId'] ) : '';
            $button_class_name = ! empty( $button['buttonClassName'] ) ? sanitize_text_field( $button['buttonClassName'] ) : '';
            $button_width = isset( $button['buttonWidth'] ) ? absint( $button['buttonWidth'] ) : 0;
            $button_classes = trim( $style_class . ( $show_arrow ? ' btn-arrow' : '' ) . ( $button_class_name ? ' ' . $button_class_name : '' ) );
            $button_style = '';

            if ( $button_width > 0 ) {
                $button_style = 'width: ' . esc_attr( $button_width ) . 'px; max-width: 100%;';
            }

            $rel_values = array();
            if ( $open_in_new_tab && ! empty( $button['relNoOpener'] ) ) {
                $rel_values[] = 'noopener';
            }
            if ( ! empty( $button['relNoFollow'] ) ) {
                $rel_values[] = 'nofollow';
            }
            if ( ! empty( $button['relSponsored'] ) ) {
                $rel_values[] = 'sponsored';
            }
            if ( ! empty( $button['relNoReferrer'] ) ) {
                $rel_values[] = 'noreferrer';
            }

            $rel = implode( ' ', array_unique( $rel_values ) );
        ?>
            <a
                href="<?php echo $url; ?>"
                class="<?php echo esc_attr( $button_classes ); ?>"
                <?php echo $button_id ? 'id="' . esc_attr( $button_id ) . '"' : ''; ?>
                <?php echo $open_in_new_tab ? 'target="_blank"' : ''; ?>
                <?php echo $rel ? 'rel="' . esc_attr( $rel ) . '"' : ''; ?>
                <?php echo $button_style ? 'style="' . esc_attr( $button_style ) . '"' : ''; ?>
            >
                <?php if ( $icon_url ) : ?>
                    <img src="<?php echo $icon_url; ?>" alt="<?php echo $icon_alt; ?>" class="btn-icon" />
                <?php endif; ?>
                <span class="pb-buttons__text"><?php echo wp_kses( $button['textHtml'], $allowed_html ); ?></span>
            </a>
        <?php endforeach; ?>
    </div>
</div>
