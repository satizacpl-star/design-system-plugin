figma.showUI(__html__, { width: 400, height: 400 });

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'generate') {
    const breakpoints = msg.breakpoints;

    await figma.loadFontAsync({ family: "Inter", style: "Bold" });
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });

    const frame = figma.createFrame();
    frame.name = "Breakpoints & Responsive Grid";
    frame.layoutMode = "VERTICAL";
    frame.counterAxisSizingMode = "AUTO";
    frame.primaryAxisSizingMode = "AUTO";
    frame.itemSpacing = 40;
    frame.paddingLeft = 80;
    frame.paddingRight = 80;
    frame.paddingTop = 80;
    frame.paddingBottom = 80;
    frame.fills = [];

    const title = figma.createText();
    title.fontName = { family: "Inter", style: "Bold" };
    title.fontSize = 32;
    title.characters = "Breakpoints & Grids";
    title.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];
    frame.appendChild(title);

    for (const bp of breakpoints) {
      const bpWrapper = figma.createFrame();
      bpWrapper.name = `${bp.name} Wrapper`;
      bpWrapper.layoutMode = "VERTICAL";
      bpWrapper.counterAxisSizingMode = "AUTO";
      bpWrapper.primaryAxisSizingMode = "AUTO";
      bpWrapper.itemSpacing = 8;
      bpWrapper.fills = [];

      const label = figma.createText();
      label.fontName = { family: "Inter", style: "Regular" };
      label.fontSize = 14;
      label.characters = `${bp.name} – ${bp.width}px`;
      label.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];

      const gridFrame = figma.createFrame();
      gridFrame.resize(bp.width, 120);
      gridFrame.name = `${bp.name} Grid`;
      gridFrame.fills = [];
      gridFrame.layoutGrids = [{
        pattern: "COLUMNS",
        sectionSize: bp.columnWidth,
        gutterSize: bp.gutter,
        count: bp.columns,
        alignment: "CENTER",
        offset: 0,
        visible: true,
        color: { r: 0, g: 0.4, b: 1, a: 0.1 }
      }];

      bpWrapper.appendChild(label);
      bpWrapper.appendChild(gridFrame);
      frame.appendChild(bpWrapper);
    }

    figma.currentPage.appendChild(frame);
    frame.x = figma.viewport.center.x - frame.width / 2;
    frame.y = figma.viewport.center.y - frame.height / 2;

    figma.notify("✅ Breakpoints grid created");
    figma.closePlugin();
  }
};