figma.showUI(__html__, { width: 400, height: 360 });

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'generate') {
    const { sizes, strokes } = msg;
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });
    await figma.loadFontAsync({ family: "Inter", style: "Bold" });

    const frame = figma.createFrame();
    frame.name = "Iconography System";
    frame.layoutMode = "VERTICAL";
    frame.counterAxisSizingMode = "AUTO";
    frame.primaryAxisSizingMode = "AUTO";
    frame.itemSpacing = 40;
    frame.paddingLeft = 80;
    frame.paddingRight = 80;
    frame.paddingTop = 80;
    frame.paddingBottom = 80;

    const title = figma.createText();
    title.fontName = { family: "Inter", style: "Bold" };
    title.fontSize = 32;
    title.characters = "Iconography Tokens";
    title.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];
    frame.appendChild(title);

    for (let size of sizes) {
      for (let stroke of strokes) {
        const block = figma.createFrame();
        block.layoutMode = "VERTICAL";
        block.counterAxisSizingMode = "AUTO";
        block.primaryAxisSizingMode = "AUTO";
        block.itemSpacing = 8;

        const icon = figma.createRectangle();
        icon.resize(size, size);
        icon.strokes = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];
        icon.strokeWeight = stroke;
        icon.name = `Icon ${size}px / ${stroke}px`;
        icon.fills = [];

        const label = figma.createText();
        label.fontName = { family: "Inter", style: "Regular" };
        label.fontSize = 14;
        label.characters = `Size: ${size}px / Stroke: ${stroke}px`;
        label.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];

        const strokeStyle = figma.createPaintStyle();
        strokeStyle.name = `Icon/Stroke/${stroke}px`;
        strokeStyle.paints = icon.strokes;

        icon.strokeStyleId = strokeStyle.id;

        block.appendChild(icon);
        block.appendChild(label);
        frame.appendChild(block);
      }
    }

    figma.currentPage.appendChild(frame);
    frame.x = figma.viewport.center.x - frame.width / 2;
    frame.y = figma.viewport.center.y - frame.height / 2;

    figma.notify("✅ Iconography system created with stroke styles");
    figma.closePlugin();
  }
};