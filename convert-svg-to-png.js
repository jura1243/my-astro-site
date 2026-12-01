const fs = require('fs');
const svg2img = require('svg2img');

// Read the SVG file
const svgPath = './public/images/profile-icon.svg';

// Convert to 16x16 PNG
svg2img(svgPath, { width: 16, height: 16 }, function(error, buffer) {
    if (error) {
        console.error('Error converting SVG to 16x16 PNG:', error);
        return;
    }
    
    // Save the 16x16 PNG
    fs.writeFileSync('./public/images/favicon-16x16.png', buffer);
    console.log('Created favicon-16x16.png');
});

// Convert to 32x32 PNG
svg2img(svgPath, { width: 32, height: 32 }, function(error, buffer) {
    if (error) {
        console.error('Error converting SVG to 32x32 PNG:', error);
        return;
    }
    
    // Save the 32x32 PNG
    fs.writeFileSync('./public/images/favicon-32x32.png', buffer);
    console.log('Created favicon-32x32.png');
});