#!/bin/bash

# Script to generate favicon files from SVG
# Requires: librsvg (for rsvg-convert) or inkscape

echo "🦊 Generating CastAgent favicons..."

# Check if rsvg-convert is available
if command -v rsvg-convert &> /dev/null; then
    echo "✓ Using rsvg-convert"
    
    # Generate PNG versions
    rsvg-convert -w 16 -h 16 favicon.svg -o favicon-16.png
    rsvg-convert -w 32 -h 32 favicon.svg -o favicon-32.png
    rsvg-convert -w 180 -h 180 favicon.svg -o apple-touch-icon.png
    rsvg-convert -w 192 -h 192 favicon.svg -o android-chrome-192.png
    rsvg-convert -w 512 -h 512 favicon.svg -o android-chrome-512.png
    
    echo "✓ Generated PNG files"
    
    # Convert PNGs to ICO (requires ImageMagick)
    if command -v convert &> /dev/null; then
        convert favicon-16.png favicon-32.png favicon.ico
        echo "✓ Generated favicon.ico"
    else
        echo "⚠ ImageMagick not found. Install it to generate favicon.ico"
        echo "  brew install imagemagick (macOS)"
    fi
    
elif command -v inkscape &> /dev/null; then
    echo "✓ Using Inkscape"
    
    inkscape -w 16 -h 16 favicon.svg -o favicon-16.png
    inkscape -w 32 -h 32 favicon.svg -o favicon-32.png
    inkscape -w 180 -h 180 favicon.svg -o apple-touch-icon.png
    inkscape -w 192 -h 192 favicon.svg -o android-chrome-192.png
    inkscape -w 512 -h 512 favicon.svg -o android-chrome-512.png
    
    echo "✓ Generated PNG files"
    
else
    echo "❌ Neither rsvg-convert nor Inkscape found!"
    echo ""
    echo "Please install one of the following:"
    echo "  macOS:   brew install librsvg"
    echo "           or brew install inkscape"
    echo "  Ubuntu:  sudo apt-get install librsvg2-bin"
    echo "           or sudo apt-get install inkscape"
    echo ""
    echo "Alternatively, use an online converter:"
    echo "  https://realfavicongenerator.net/"
    echo "  https://www.favicon-generator.org/"
    exit 1
fi

echo ""
echo "✅ Done! Generated files:"
echo "   - favicon.svg (already exists)"
echo "   - favicon.ico (for browsers)"
echo "   - apple-touch-icon.png (180×180 for iOS)"
echo "   - android-chrome-192.png (for Android)"
echo "   - android-chrome-512.png (for Android)"
echo ""
echo "All favicons are ready to use! 🎉"
