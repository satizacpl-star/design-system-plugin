// code.js
figma.showUI(__html__, { width: 400, height: 380 });

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'generate') {
    const customShadows = msg.shadows;

    await figma.loadFontAsync({ family: "Inter", style: "Bold" });
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });

    const frame = figma.createFrame();
    frame.name = "Elevation System";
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
    title.characters = "Elevation Tokens";
    title.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];
    frame.appendChild(title);

    for (const token of customShadows) {
      const block = figma.createFrame();
      block.layoutMode = "VERTICAL";
      block.counterAxisSizingMode = "AUTO";
      block.primaryAxisSizingMode = "AUTO";
      block.itemSpacing = 8;

      const rect = figma.createRectangle();
      rect.resize(160, 80);
      rect.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
      const shadowEffect = {
        type: "DROP_SHADOW",
        color: { r: 0, g: 0, b: 0, a: token.opacity },
        offset: { x: token.x, y: token.y },
        radius: token.blur,
        visible: true,
        blendMode: "NORMAL"
      };
      rect.effects = [shadowEffect];

      const label = figma.createText();
      label.fontName = { family: "Inter", style: "Regular" };
      label.fontSize = 14;
      label.characters = `${token.name} - Blur: ${token.blur}, Y: ${token.y}, Opacity: ${token.opacity}`;
      label.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];

      const shadowStyle = figma.createEffectStyle();
      shadowStyle.name = token.name;
      shadowStyle.effects = [shadowEffect];

      block.appendChild(rect);
      block.appendChild(label);
      frame.appendChild(block);
    }

    figma.currentPage.appendChild(frame);
    frame.x = figma.viewport.center.x - frame.width / 2;
    frame.y = figma.viewport.center.y - frame.height / 2;

    figma.notify("✅ Elevation system created with published styles");
    figma.closePlugin();
  }
};