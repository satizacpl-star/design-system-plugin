figma.showUI(__html__, { width: 400, height: 380 });

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'generate') {
    const motions = msg.motions;

    await figma.loadFontAsync({ family: "Inter", style: "Bold" });
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });

    const frame = figma.createFrame();
    frame.name = "Motion System";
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
    title.characters = "Motion Tokens";
    title.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];
    frame.appendChild(title);

    for (const motion of motions) {
      const block = figma.createFrame();
      block.layoutMode = "VERTICAL";
      block.counterAxisSizingMode = "AUTO";
      block.primaryAxisSizingMode = "AUTO";
      block.itemSpacing = 8;

      const preview = figma.createRectangle();
      preview.resize(160, 20);
      preview.fills = [{ type: 'SOLID', color: { r: 0, g: 0.5, b: 1 } }];
      preview.name = motion.name;

      const label = figma.createText();
      label.fontName = { family: "Inter", style: "Regular" };
      label.fontSize = 14;
      label.characters = `${motion.name} – ${motion.duration}ms – ${motion.easing}`;
      label.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];

      block.appendChild(preview);
      block.appendChild(label);
      frame.appendChild(block);
    }

    figma.currentPage.appendChild(frame);
    frame.x = figma.viewport.center.x - frame.width / 2;
    frame.y = figma.viewport.center.y - frame.height / 2;

    figma.notify("✅ Motion system created");
    figma.closePlugin();
  }
};
