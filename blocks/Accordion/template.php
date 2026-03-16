<?php
/**
 * Accordion block template
 *
 * @var array $context
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$attributes       = $context['attributes'] ?? array();
$block_id         = ! empty( $attributes['anchor'] ) ? sanitize_title( $attributes['anchor'] ) : '';
$block_class_name = ! empty( $attributes['className'] ) ? sanitize_text_field( $attributes['className'] ) : '';
$items            = $attributes['items'] ?? array();
$open_first_item  = ! empty( $attributes['openFirstItem'] );

if ( empty( $items ) ) {
	return;
}

$block_style = '';

if ( null !== ( $attributes['marginTop'] ?? null ) ) {
	$block_style .= ' --pb-accordion-margin-top: ' . esc_attr( $attributes['marginTop'] ) . 'px;';
}

if ( null !== ( $attributes['marginBottom'] ?? null ) ) {
	$block_style .= ' --pb-accordion-margin-bottom: ' . esc_attr( $attributes['marginBottom'] ) . 'px;';
}

if ( null !== ( $attributes['marginTopMobile'] ?? null ) ) {
	$block_style .= ' --pb-accordion-margin-top-mobile: ' . esc_attr( $attributes['marginTopMobile'] ) . 'px;';
}

if ( null !== ( $attributes['marginBottomMobile'] ?? null ) ) {
	$block_style .= ' --pb-accordion-margin-bottom-mobile: ' . esc_attr( $attributes['marginBottomMobile'] ) . 'px;';
}
?>

<div class="<?php echo esc_attr( trim( 'pb-accordion-block' . ( $block_class_name ? ' ' . $block_class_name : '' ) ) ); ?>" <?php echo $block_id ? 'id="' . esc_attr( $block_id ) . '"' : ''; ?> style="<?php echo esc_attr( trim( $block_style ) ); ?>">
	<div class="pb-accordion" data-pb-accordion>
		<?php foreach ( $items as $index => $item ) :
			if ( ! is_array( $item ) ) {
				continue;
			}

			$is_open  = $open_first_item && 0 === $index;
			$question = $item['question'] ?? '';
			$answer   = $item['answer'] ?? '';
			?>
			<div class="pb-accordion__item<?php echo $is_open ? ' is-open' : ''; ?>">
				<button class="pb-accordion__header" type="button" aria-expanded="<?php echo $is_open ? 'true' : 'false'; ?>">
					<span class="pb-accordion__question"><?php echo esc_html( $question ); ?></span>
					<span class="pb-accordion__icon pb-accordion__icon--plus" aria-hidden="true">
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M12 8V16M8 12H16M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="#3B5BBE" stroke-opacity="0.878431" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
						</svg>
					</span>
					<span class="pb-accordion__icon pb-accordion__icon--minus" aria-hidden="true">
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M8 12H16M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="#3B5BBE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
						</svg>
					</span>
				</button>
				<div class="pb-accordion__content"<?php echo $is_open ? ' style="max-height:none;"' : ''; ?>>
					<?php echo esc_html( $answer ); ?>
				</div>
			</div>
		<?php endforeach; ?>
	</div>
</div>
