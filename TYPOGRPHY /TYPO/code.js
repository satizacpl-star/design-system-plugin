figma.showUI(__html__, { width: 400, height: 320 });

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'generate') {
    let fontName = { family: msg.fontFamily, style: msg.fontWeight };
    let displaySize = parseInt(msg.displaySize);
    let collection = msg.collection || "Typography";

    const scale = [1.0, 0.666, 0.75, 0.66, 0.8, 0.8, 0.875, 0.75, 0.833];
    const labels = ["Display", "H1", "H2", "H3", "H4", "H5", "H6", "Body", "Caption"];

    const calculatedSizes = labels.map((name, index) => ({
      name,
      size: Math.round(displaySize * scale.slice(0, index + 1).reduce((a, b) => a * b, 1))
    }));

    try {
      await figma.loadFontAsync(fontName);
    } catch (err) {
      figma.notify(`⚠️ Font not available: ${fontName.family} ${fontName.style}. Using Inter / Regular.`);
      fontName = { family: "Inter", style: "Regular" };
      await figma.loadFontAsync(fontName);
    }

    const frame = figma.createFrame();
    frame.name = "Typography System";
    frame.layoutMode = "VERTICAL";
    frame.counterAxisSizingMode = "AUTO";
    frame.primaryAxisSizingMode = "AUTO";
    frame.itemSpacing = 40;
    frame.paddingLeft = 80;
    frame.paddingRight = 80;
    frame.paddingTop = 80;
    frame.paddingBottom = 80;

    await figma.loadFontAsync({ family: "Inter", style: "Bold" });
    const titleText = figma.createText();
    titleText.characters = "Typography System";
    titleText.fontSize = 32;
    titleText.fontName = { family: "Inter", style: "Bold" };
    titleText.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];
    frame.appendChild(titleText);

    const metaText = figma.createText();
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });
    metaText.characters = `Font: ${fontName.family}, Weight: ${fontName.style}`;
    metaText.fontSize = 16;
    metaText.fontName = { family: "Inter", style: "Regular" };
    metaText.fills = [{ type: 'SOLID', color: { r: 0.3, g: 0.3, b: 0.3 } }];
    frame.appendChild(metaText);

    for (const style of calculatedSizes) {
      try {
        const text = figma.createText();
        await figma.loadFontAsync(fontName);
        text.characters = `${style.name} / ${style.size}px\nThe quick brown fox jumps over the lazy dog.`;
        text.fontSize = style.size;
        text.fontName = fontName;
        text.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];

        const textStyle = figma.createTextStyle();
        textStyle.name = `${collection}/${style.name}/${fontName.style}`;
        textStyle.fontName = fontName;
        textStyle.fontSize = style.size;
        textStyle.lineHeight = {
          unit: "PIXELS",
          value: Math.round(style.size * 1.4)
        };

        frame.appendChild(text);
      } catch (err) {
        console.error(`Failed to generate ${style.name}:`, err);
      }
    }

    const selection = figma.currentPage.selection.find(n => n.type === "FRAME") || null;
    if (selection) {
      selection.appendChild(frame);
    } else {
      figma.currentPage.appendChild(frame);
      frame.x = figma.viewport.center.x - frame.width / 2;
      frame.y = figma.viewport.center.y - frame.height / 2;
    }

    figma.notify("✅ Typography system created");
    figma.closePlugin();
  }
};
