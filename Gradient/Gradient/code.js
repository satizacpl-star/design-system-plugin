// Gradient Background Generator Plugin Script
figma.showUI(__html__, { width: 360, height: 600 });

figma.ui.onmessage = function (msg) {
  if (msg.type === 'generate-gradient') {
    var settings = msg.settings;
    var width = settings.width;
    var height = settings.height;
    var angle = settings.angle;
    var colors = settings.colors;
    var animate = settings.animate;
    var saveStyle = settings.saveStyle;
    var autoLayout = settings.autoLayout;
    var exportToken = settings.exportToken;

    var node = figma.createRectangle();
    node.resize(width, height);

    var gradientStops = [];
    for (var i = 0; i < colors.length; i++) {
      gradientStops.push({
        position: colors.length === 1 ? 0.5 : i / (colors.length - 1),
        color: hexToRgbObject(colors[i])
      });
    }

    node.fills = [{
      type: 'GRADIENT_LINEAR',
      gradientTransform: getTransformFromAngle(angle),
      gradientStops: gradientStops
    }];

    // Add simple animation effect (e.g., blur)
    if (animate) {
      node.effects = [{
        type: 'LAYER_BLUR',
        radius: 40,
        visible: true
      }];
    }

    // Save PaintStyle
    if (saveStyle) {
      var paintStyle = figma.createPaintStyle();
      paintStyle.name = "Gradient/" + angle + "deg";
      paintStyle.paints = node.fills;
    }

    // Auto Layout frame with label
    if (autoLayout) {
      figma.loadFontAsync({ family: "Inter", style: "Regular" }).then(function () {
        var frame = figma.createFrame();
        frame.layoutMode = 'VERTICAL';
        frame.primaryAxisSizingMode = 'AUTO';
        frame.counterAxisSizingMode = 'AUTO';
        frame.itemSpacing = 8;
        frame.paddingTop = 16;
        frame.paddingBottom = 16;
        frame.paddingLeft = 16;
        frame.paddingRight = 16;

        var label = figma.createText();
        label.characters = 'Gradient: ' + angle + '°';
        frame.appendChild(label);
        frame.appendChild(node);
        figma.currentPage.appendChild(frame);
      }).catch(function (err) {
        console.error('Font load failed:', err);
        figma.currentPage.appendChild(node);
      });
    } else {
      figma.currentPage.appendChild(node);
    }

    // Export token log (optional)
    if (exportToken) {
      console.log('Export token:', {
        type: 'gradient',
        angle: angle,
        stops: gradientStops
      });
    }

    figma.closePlugin('✅ Gradient generated.');
  }
};

function hexToRgbObject(hex) {
  hex = hex.replace('#', '');
  if (hex.length === 3) {
    hex = hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];
  }
  var bigint = parseInt(hex, 16);
  var r = (bigint >> 16) & 255;
  var g = (bigint >> 8) & 255;
  var b = bigint & 255;
  return { r: r / 255, g: g / 255, b: b / 255, a: 1 };
}

function getTransformFromAngle(angle) {
  var rad = angle * Math.PI / 180;
  var x = Math.cos(rad);
  var y = Math.sin(rad);
  return [
    [x, y, 0],
    [-y, x, 0]
  ];
}
