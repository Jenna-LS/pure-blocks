<?php
/**
 * Split Section Column template
 *
 * @var array $context
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$content = $context['content'] ?? '';
?>

<div class="pb-split-section__col">
	<div class="pb-split-section__inner">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	</div>
</div>
