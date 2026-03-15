# PureBlocks

Gutenberg blocks plugin with a shared module system.

## Structure
- `blocks/` - block folders (each contains block.js, editor.css, frontend.js, style.css, template.php, BlockClass.php)
- `modules/` - shared JS modules
- `inc/` - PHP base Block class and autoloader
- `build/blocks/` - compiled editor scripts

## Build
```bash
npm install
npm run build
```

Dev:
```bash
npm run start
```

The build outputs bundled editor scripts to `build/blocks/<block>.js`.
