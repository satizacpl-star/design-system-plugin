figma.showUI(__html__, { width: 500, height: 600 });

function generateShades(baseHex, steps) {
  const shades = [];
  const { r, g, b } = hexToRgb(baseHex);
  for (let i = 0; i < steps; i++) {
    const factor = 1 - (i * 0.1);
    shades.push(rgbToHex(
      Math.round(r * factor),
      Math.round(g * factor),
      Math.round(b * factor)
    ));
  }
  return shades;
}

function hexToRgb(hex) {
  const bigint = parseInt(hex.slice(1), 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255
  };
}

function rgbToPaint(color) {
  return {
    type: "SOLID",
    color: {
      r: color.r / 255,
      g: color.g / 255,
      b: color.b / 255
    }
  };
}

function rgbToHex(r, g, b) {
  return "#" + [r, g, b].map(x => {
    const hex = x.toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  }).join("");
}

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'generate') {
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });
    await figma.loadFontAsync({ family: "Inter", style: "Bold" });

    const FRAME_PADDING = 80;
    const SWATCH_SIZE = 60;
    const SWATCH_GAP = 20;

    // Outer frame
    const frame = figma.createFrame();
    frame.name = "Color Palette / Color Options / Light Mode";
    frame.layoutMode = "VERTICAL";
    frame.primaryAxisSizingMode = "AUTO";
    frame.counterAxisSizingMode = "AUTO";
    frame.paddingLeft = FRAME_PADDING;
    frame.paddingRight = FRAME_PADDING;
    frame.paddingTop = FRAME_PADDING;
    frame.paddingBottom = FRAME_PADDING;
    frame.itemSpacing = 40;

    // Title
    const title = figma.createText();
    title.characters = "Color Palette / Color Options / Light Mode";
    title.fontSize = 24;
    title.fontName = { family: "Inter", style: "Bold" };
    frame.appendChild(title);

    // For each color family
    msg.colors.forEach((item) => {
      const shades = generateShades(item.hex, 10);

      const rowFrame = figma.createFrame();
      rowFrame.layoutMode = "HORIZONTAL";
      rowFrame.primaryAxisSizingMode = "AUTO";
      rowFrame.counterAxisSizingMode = "AUTO";
      rowFrame.itemSpacing = SWATCH_GAP;

      // Label on the left
      const label = figma.createText();
      label.characters = item.name;
      label.fontSize = 16;
      label.fontName = { family: "Inter", style: "Bold" };
      label.resize(60, SWATCH_SIZE);
      rowFrame.appendChild(label);

      shades.forEach((shade, i) => {
        // Rectangle swatch
        const rect = figma.createRectangle();
        rect.resize(SWATCH_SIZE, SWATCH_SIZE);
        rect.fills = [rgbToPaint(hexToRgb(shade))];

        // Label under swatch
        const swatchLabel = figma.createText();
        swatchLabel.characters = `${(i + 1) * 50}\n${shade}`;
        swatchLabel.fontSize = 10;
        swatchLabel.textAlignHorizontal = "CENTER";
        swatchLabel.textAutoResize = "WIDTH_AND_HEIGHT";

        // Group
        const group = figma.group([rect, swatchLabel], figma.currentPage);
        swatchLabel.y = rect.y + SWATCH_SIZE + 4;
        swatchLabel.x = rect.x;

        rowFrame.appendChild(group);

        // Also create paint style
        const style = figma.createPaintStyle();
        style.name = `${item.name}/${(i + 1) * 50}`;
        style.paints = [rgbToPaint(hexToRgb(shade))];
      });

      frame.appendChild(rowFrame);
    });

    // Instructions text
    const instructions = figma.createText();
    instructions.characters =
`Tips and Instructions:

- For every color you see in the frame there is a color variable generated.
- You can click and modify any individual color.
- Colors are set up as variables you can use across your designs.
- Use the Color Design System collection in the Variables panel to access these colors.`;
    instructions.fontSize = 12;
    instructions.textAutoResize = "WIDTH_AND_HEIGHT";
    frame.appendChild(instructions);

    // Place the frame nicely
    figma.currentPage.appendChild(frame);
    frame.x = figma.viewport.center.x - frame.width / 2;
    frame.y = figma.viewport.center.y - frame.height / 2;

    figma.notify("Color palette created on canvas!");
  }
};
