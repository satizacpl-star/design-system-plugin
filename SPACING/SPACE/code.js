figma.showUI(__html__, { width: 400, height: 300 });

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'generate') {
    const base = parseInt(msg.baseSpacing);
    const unit = msg.unit;
    const steps = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16];
    const spacingValues = steps.map(step => ({ label: `spacing-${step}`, value: step * base }));

    const frame = figma.createFrame();
    frame.name = "Spacing & Layout System";
    frame.layoutMode = "VERTICAL";
    frame.counterAxisSizingMode = "AUTO";
    frame.primaryAxisSizingMode = "AUTO";
    frame.itemSpacing = 32;
    frame.paddingLeft = 80;
    frame.paddingRight = 80;
    frame.paddingTop = 80;
    frame.paddingBottom = 80;

    await figma.loadFontAsync({ family: "Inter", style: "Bold" });
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });

    const title = figma.createText();
    title.fontName = { family: "Inter", style: "Bold" };
    title.fontSize = 32;
    title.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];
    title.characters = "Spacing Tokens";
    frame.appendChild(title);

    for (const { label, value } of spacingValues) {
      const token = figma.createFrame();
      token.layoutMode = "HORIZONTAL";
      token.counterAxisSizingMode = "AUTO";
      token.primaryAxisSizingMode = "AUTO";
      token.itemSpacing = 16;

      const block = figma.createRectangle();
      block.resize(value, 24);
      block.fills = [{ type: 'SOLID', color: { r: 0.2, g: 0.6, b: 1 } }];

      const labelText = figma.createText();
      labelText.fontName = { family: "Inter", style: "Regular" };
      labelText.fontSize = 14;
      labelText.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];
      labelText.characters = `${label} = ${value}${unit}`;

      token.appendChild(block);
      token.appendChild(labelText);
      frame.appendChild(token);
    }

    figma.currentPage.appendChild(frame);
    frame.x = figma.viewport.center.x - frame.width / 2;
    frame.y = figma.viewport.center.y - frame.height / 2;

    figma.notify("✅ Spacing system generated");
    figma.closePlugin();
  }
};