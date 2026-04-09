const elements = {
  imageInput: document.getElementById("imageInput"),
  previewCanvas: document.getElementById("previewCanvas"),
  emptyState: document.getElementById("emptyState"),
  dropZone: document.getElementById("dropZone"),
  imageMeta: document.getElementById("imageMeta"),
  downloadBtn: document.getElementById("downloadBtn"),
  resetBtn: document.getElementById("resetBtn"),
  presetSelect: document.getElementById("presetSelect"),
  watermarkText: document.getElementById("watermarkText"),
  fontFamily: document.getElementById("fontFamily"),
  positionSelect: document.getElementById("positionSelect"),
  textColor: document.getElementById("textColor"),
  outlineColor: document.getElementById("outlineColor"),
  opacityRange: document.getElementById("opacityRange"),
  sizeRange: document.getElementById("sizeRange"),
  rotationRange: document.getElementById("rotationRange"),
  marginRange: document.getElementById("marginRange"),
  spacingRange: document.getElementById("spacingRange"),
  tileGapXRange: document.getElementById("tileGapXRange"),
  tileGapYRange: document.getElementById("tileGapYRange"),
  boldToggle: document.getElementById("boldToggle"),
  italicToggle: document.getElementById("italicToggle"),
  uppercaseToggle: document.getElementById("uppercaseToggle"),
  underlineToggle: document.getElementById("underlineToggle"),
  shadowToggle: document.getElementById("shadowToggle"),
  outlineToggle: document.getElementById("outlineToggle"),
  tileToggle: document.getElementById("tileToggle"),
  opacityValue: document.getElementById("opacityValue"),
  sizeValue: document.getElementById("sizeValue"),
  rotationValue: document.getElementById("rotationValue"),
  marginValue: document.getElementById("marginValue"),
  spacingValue: document.getElementById("spacingValue"),
  tileGapXValue: document.getElementById("tileGapXValue"),
  tileGapYValue: document.getElementById("tileGapYValue"),
};

const ctx = elements.previewCanvas.getContext("2d");

const defaultStyle = {
  preset: "signature",
  text: "Photo by Your Name",
  fontFamily: "Georgia, serif",
  position: "bottom-right",
  color: "#ffffff",
  outlineColor: "#111827",
  opacity: 32,
  sizeRatio: 7,
  rotation: -16,
  marginRatio: 4,
  letterSpacing: 2,
  tileGapXRatio: 8,
  tileGapYRatio: 8,
  bold: true,
  italic: false,
  uppercase: false,
  underline: false,
  shadow: true,
  outline: true,
  tiled: false,
};

const presetStyles = {
  signature: {
    text: "Photo by Your Name",
    fontFamily: "'Brush Script MT', cursive",
    position: "bottom-right",
    color: "#ffffff",
    outlineColor: "#0f172a",
    opacity: 34,
    sizeRatio: 8,
    rotation: -6,
    marginRatio: 4,
    letterSpacing: 1,
    tileGapXRatio: 8,
    tileGapYRatio: 8,
    bold: false,
    italic: false,
    uppercase: false,
    underline: false,
    shadow: true,
    outline: false,
    tiled: false,
  },
  stamp: {
    text: "CONFIDENTIAL",
    fontFamily: "'Trebuchet MS', sans-serif",
    position: "center",
    color: "#d62828",
    outlineColor: "#ffffff",
    opacity: 42,
    sizeRatio: 11,
    rotation: -18,
    marginRatio: 4,
    letterSpacing: 6,
    tileGapXRatio: 8,
    tileGapYRatio: 8,
    bold: true,
    italic: false,
    uppercase: true,
    underline: true,
    shadow: false,
    outline: true,
    tiled: false,
  },
  diagonal: {
    text: "Copyright 2026",
    fontFamily: "Verdana, sans-serif",
    position: "center",
    color: "#ffffff",
    outlineColor: "#111827",
    opacity: 16,
    sizeRatio: 6,
    rotation: -32,
    marginRatio: 4,
    letterSpacing: 4,
    tileGapXRatio: 8,
    tileGapYRatio: 8,
    bold: true,
    italic: false,
    uppercase: true,
    underline: false,
    shadow: false,
    outline: true,
    tiled: true,
  },
  mesh: {
    text: "DO NOT REUSE",
    fontFamily: "'Trebuchet MS', sans-serif",
    position: "center",
    color: "#ffffff",
    outlineColor: "#111827",
    opacity: 14,
    sizeRatio: 6,
    rotation: -32,
    marginRatio: 4,
    letterSpacing: 3,
    tileGapXRatio: 6,
    tileGapYRatio: 6,
    bold: true,
    italic: false,
    uppercase: true,
    underline: false,
    shadow: false,
    outline: true,
    tiled: true,
  },
  bottombar: {
    text: "Your Studio Name",
    fontFamily: "'Palatino Linotype', serif",
    position: "bottom-center",
    color: "#fff7ed",
    outlineColor: "#0f172a",
    opacity: 76,
    sizeRatio: 6,
    rotation: 0,
    marginRatio: 3,
    letterSpacing: 3,
    tileGapXRatio: 8,
    tileGapYRatio: 8,
    bold: true,
    italic: false,
    uppercase: true,
    underline: false,
    shadow: true,
    outline: true,
    tiled: false,
  },
  minimal: {
    text: "(c) Your Name",
    fontFamily: "Georgia, serif",
    position: "top-left",
    color: "#ffffff",
    outlineColor: "#111827",
    opacity: 26,
    sizeRatio: 5,
    rotation: 0,
    marginRatio: 4,
    letterSpacing: 1,
    tileGapXRatio: 8,
    tileGapYRatio: 8,
    bold: true,
    italic: false,
    uppercase: false,
    underline: false,
    shadow: false,
    outline: true,
    tiled: false,
  },
};

const state = {
  image: null,
  imageName: "",
  style: { ...defaultStyle },
};

function syncControls() {
  const { style } = state;

  elements.presetSelect.value = style.preset;
  elements.watermarkText.value = style.text;
  elements.fontFamily.value = style.fontFamily;
  elements.positionSelect.value = style.position;
  elements.textColor.value = style.color;
  elements.outlineColor.value = style.outlineColor;
  elements.opacityRange.value = style.opacity;
  elements.sizeRange.value = style.sizeRatio;
  elements.rotationRange.value = style.rotation;
  elements.marginRange.value = style.marginRatio;
  elements.spacingRange.value = style.letterSpacing;
  elements.tileGapXRange.value = style.tileGapXRatio;
  elements.tileGapYRange.value = style.tileGapYRatio;
  elements.boldToggle.checked = style.bold;
  elements.italicToggle.checked = style.italic;
  elements.uppercaseToggle.checked = style.uppercase;
  elements.underlineToggle.checked = style.underline;
  elements.shadowToggle.checked = style.shadow;
  elements.outlineToggle.checked = style.outline;
  elements.tileToggle.checked = style.tiled;

  elements.opacityValue.textContent = `${style.opacity}%`;
  elements.sizeValue.textContent = `${style.sizeRatio}%`;
  elements.rotationValue.textContent = `${style.rotation} deg`;
  elements.marginValue.textContent = `${style.marginRatio}%`;
  elements.spacingValue.textContent = `${style.letterSpacing} px`;
  elements.tileGapXValue.textContent = `${style.tileGapXRatio}%`;
  elements.tileGapYValue.textContent = `${style.tileGapYRatio}%`;
}

function applyPreset(name) {
  state.style = {
    ...state.style,
    ...presetStyles[name],
    preset: name,
  };
  syncControls();
  render();
}

function setEmptyState(isEmpty) {
  elements.emptyState.classList.toggle("hidden", !isEmpty);
  elements.downloadBtn.disabled = isEmpty;
}

function updateMeta() {
  if (!state.image) {
    elements.imageMeta.textContent = "No image loaded";
    return;
  }

  elements.imageMeta.textContent = `${state.imageName} - ${state.image.width} x ${state.image.height}`;
}

function getLines() {
  const text = state.style.uppercase
    ? state.style.text.toUpperCase()
    : state.style.text;

  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function getFontSize(width, height) {
  return Math.max(18, Math.round((Math.min(width, height) * state.style.sizeRatio) / 100));
}

function getFontString(fontSize) {
  const fontStyle = state.style.italic ? "italic " : "";
  const fontWeight = state.style.bold ? "700 " : "400 ";
  return `${fontStyle}${fontWeight}${fontSize}px ${state.style.fontFamily}`;
}

function measureTextWithSpacing(context, text) {
  const baseWidth = context.measureText(text).width;
  if (text.length <= 1) {
    return baseWidth;
  }

  return baseWidth + state.style.letterSpacing * (text.length - 1);
}

function drawTextWithSpacing(context, text, x, y, lineWidth) {
  let cursorX = x;

  for (const char of text) {
    if (state.style.outline) {
      context.strokeText(char, cursorX, y);
    }

    context.fillText(char, cursorX, y);
    cursorX += context.measureText(char).width + state.style.letterSpacing;
  }

  if (state.style.underline) {
    context.save();
    const underlineY = y + Math.max(2, context.lineWidth * 1.75);
    context.beginPath();
    context.moveTo(x, underlineY);
    context.lineTo(x + lineWidth, underlineY);
    context.lineWidth = Math.max(1.5, context.lineWidth);
    context.strokeStyle = state.style.color;
    context.stroke();
    context.restore();
  }
}

function drawWatermarkBlock(context, lines, left, top, blockWidth, lineHeight, fontSize) {
  lines.forEach((line, index) => {
    const lineWidth = measureTextWithSpacing(context, line);
    const offsetX = left + (blockWidth - lineWidth) / 2;
    const baselineY = top + fontSize + index * lineHeight;
    drawTextWithSpacing(context, line, offsetX, baselineY, lineWidth);
  });
}

function getBlockDimensions(context, lines, fontSize) {
  const lineHeight = fontSize * 1.2;
  const widths = lines.map((line) => measureTextWithSpacing(context, line));
  const blockWidth = Math.max(...widths, 0);
  const blockHeight = fontSize + Math.max(0, lines.length - 1) * lineHeight;
  return { blockWidth, blockHeight, lineHeight };
}

function getBlockOrigin(width, height, blockWidth, blockHeight, margin) {
  switch (state.style.position) {
    case "top-left":
      return { x: margin, y: margin };
    case "top-center":
      return { x: (width - blockWidth) / 2, y: margin };
    case "top-right":
      return { x: width - margin - blockWidth, y: margin };
    case "center":
      return { x: (width - blockWidth) / 2, y: (height - blockHeight) / 2 };
    case "bottom-left":
      return { x: margin, y: height - margin - blockHeight };
    case "bottom-center":
      return { x: (width - blockWidth) / 2, y: height - margin - blockHeight };
    case "bottom-right":
    default:
      return { x: width - margin - blockWidth, y: height - margin - blockHeight };
  }
}

function prepareTextStyle(context, fontSize) {
  context.font = getFontString(fontSize);
  context.fillStyle = state.style.color;
  context.strokeStyle = state.style.outlineColor;
  context.lineJoin = "round";
  context.lineWidth = Math.max(1.5, fontSize * 0.08);
  context.textBaseline = "alphabetic";

  if (state.style.shadow) {
    context.shadowColor = "rgba(15, 23, 42, 0.42)";
    context.shadowBlur = Math.max(4, fontSize * 0.16);
    context.shadowOffsetX = Math.max(1, fontSize * 0.05);
    context.shadowOffsetY = Math.max(1, fontSize * 0.05);
  } else {
    context.shadowColor = "transparent";
    context.shadowBlur = 0;
    context.shadowOffsetX = 0;
    context.shadowOffsetY = 0;
  }
}

function drawSingleWatermark(context, width, height, lines, fontSize) {
  const margin = (Math.min(width, height) * state.style.marginRatio) / 100;
  const { blockWidth, blockHeight, lineHeight } = getBlockDimensions(context, lines, fontSize);
  const origin = getBlockOrigin(width, height, blockWidth, blockHeight, margin);
  const centerX = origin.x + blockWidth / 2;
  const centerY = origin.y + blockHeight / 2;

  context.save();
  context.translate(centerX, centerY);
  context.rotate((state.style.rotation * Math.PI) / 180);
  drawWatermarkBlock(
    context,
    lines,
    -blockWidth / 2,
    -blockHeight / 2,
    blockWidth,
    lineHeight,
    fontSize
  );
  context.restore();
}

function drawRepeatedWatermark(context, width, height, lines, fontSize) {
  const { blockWidth, blockHeight, lineHeight } = getBlockDimensions(context, lines, fontSize);
  const radians = (state.style.rotation * Math.PI) / 180;
  const cos = Math.abs(Math.cos(radians));
  const sin = Math.abs(Math.sin(radians));
  const rotatedWidth = blockWidth * cos + blockHeight * sin;
  const rotatedHeight = blockWidth * sin + blockHeight * cos;
  const baseSize = Math.min(width, height);
  const gapX = (baseSize * state.style.tileGapXRatio) / 100;
  const gapY = (baseSize * state.style.tileGapYRatio) / 100;
  const stepX = Math.max(rotatedWidth + gapX, fontSize * 2.5);
  const stepY = Math.max(rotatedHeight + gapY, fontSize * 2);
  const startX = -rotatedWidth;
  const startY = -rotatedHeight;

  let rowIndex = 0;
  for (let y = startY; y < height + rotatedHeight; y += stepY) {
    const rowOffset = rowIndex % 2 === 0 ? 0 : stepX / 2;
    for (let x = startX; x < width + rotatedWidth; x += stepX) {
      context.save();
      context.translate(x + rowOffset, y);
      context.rotate(radians);
      drawWatermarkBlock(
        context,
        lines,
        -blockWidth / 2,
        -blockHeight / 2,
        blockWidth,
        lineHeight,
        fontSize
      );
      context.restore();
    }
    rowIndex += 1;
  }
}

function renderPlaceholder() {
  const { width, height } = elements.previewCanvas;
  ctx.clearRect(0, 0, width, height);

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "rgba(208, 99, 45, 0.12)");
  gradient.addColorStop(1, "rgba(34, 146, 135, 0.08)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
}

function render() {
  if (!state.image) {
    renderPlaceholder();
    setEmptyState(true);
    updateMeta();
    return;
  }

  const width = state.image.width;
  const height = state.image.height;
  elements.previewCanvas.width = width;
  elements.previewCanvas.height = height;

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(state.image, 0, 0, width, height);

  const lines = getLines();
  if (lines.length === 0) {
    setEmptyState(false);
    updateMeta();
    return;
  }

  const fontSize = getFontSize(width, height);

  ctx.save();
  ctx.globalAlpha = state.style.opacity / 100;
  prepareTextStyle(ctx, fontSize);

  if (state.style.tiled) {
    drawRepeatedWatermark(ctx, width, height, lines, fontSize);
  } else {
    drawSingleWatermark(ctx, width, height, lines, fontSize);
  }

  ctx.restore();

  setEmptyState(false);
  updateMeta();
}

function updateStyle(patch) {
  state.style = { ...state.style, ...patch };
  syncControls();
  render();
}

function readFile(file) {
  if (!file) {
    return;
  }

  const objectUrl = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    state.image = image;
    state.imageName = file.name;
    render();
    URL.revokeObjectURL(objectUrl);
  };
  image.src = objectUrl;
}

function downloadImage() {
  if (!state.image) {
    return;
  }

  const name = state.imageName.replace(/\.[^.]+$/, "") || "watermarked-photo";
  elements.previewCanvas.toBlob((blob) => {
    if (!blob) {
      return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${name}-watermarked.png`;
    link.click();
    URL.revokeObjectURL(url);
  }, "image/png");
}

function bindControls() {
  elements.imageInput.addEventListener("change", (event) => {
    readFile(event.target.files?.[0]);
  });

  elements.dropZone.addEventListener("click", () => {
    elements.imageInput.click();
  });

  elements.dropZone.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      elements.imageInput.click();
    }
  });

  elements.presetSelect.addEventListener("change", (event) => {
    applyPreset(event.target.value);
  });

  elements.watermarkText.addEventListener("input", (event) => {
    updateStyle({ text: event.target.value });
  });

  elements.fontFamily.addEventListener("change", (event) => {
    updateStyle({ fontFamily: event.target.value });
  });

  elements.positionSelect.addEventListener("change", (event) => {
    updateStyle({ position: event.target.value });
  });

  elements.textColor.addEventListener("input", (event) => {
    updateStyle({ color: event.target.value });
  });

  elements.outlineColor.addEventListener("input", (event) => {
    updateStyle({ outlineColor: event.target.value });
  });

  elements.opacityRange.addEventListener("input", (event) => {
    updateStyle({ opacity: Number(event.target.value) });
  });

  elements.sizeRange.addEventListener("input", (event) => {
    updateStyle({ sizeRatio: Number(event.target.value) });
  });

  elements.rotationRange.addEventListener("input", (event) => {
    updateStyle({ rotation: Number(event.target.value) });
  });

  elements.marginRange.addEventListener("input", (event) => {
    updateStyle({ marginRatio: Number(event.target.value) });
  });

  elements.spacingRange.addEventListener("input", (event) => {
    updateStyle({ letterSpacing: Number(event.target.value) });
  });

  elements.tileGapXRange.addEventListener("input", (event) => {
    updateStyle({ tileGapXRatio: Number(event.target.value) });
  });

  elements.tileGapYRange.addEventListener("input", (event) => {
    updateStyle({ tileGapYRatio: Number(event.target.value) });
  });

  elements.boldToggle.addEventListener("change", (event) => {
    updateStyle({ bold: event.target.checked });
  });

  elements.italicToggle.addEventListener("change", (event) => {
    updateStyle({ italic: event.target.checked });
  });

  elements.uppercaseToggle.addEventListener("change", (event) => {
    updateStyle({ uppercase: event.target.checked });
  });

  elements.underlineToggle.addEventListener("change", (event) => {
    updateStyle({ underline: event.target.checked });
  });

  elements.shadowToggle.addEventListener("change", (event) => {
    updateStyle({ shadow: event.target.checked });
  });

  elements.outlineToggle.addEventListener("change", (event) => {
    updateStyle({ outline: event.target.checked });
  });

  elements.tileToggle.addEventListener("change", (event) => {
    if (event.target.checked) {
      updateStyle({
        tiled: true,
        rotation: state.style.rotation === 0 ? -32 : state.style.rotation,
        tileGapXRatio: Math.min(state.style.tileGapXRatio, 10),
        tileGapYRatio: Math.min(state.style.tileGapYRatio, 10),
      });
      return;
    }

    updateStyle({ tiled: false });
  });

  elements.downloadBtn.addEventListener("click", downloadImage);
  elements.resetBtn.addEventListener("click", () => applyPreset(state.style.preset));

  ["dragenter", "dragover"].forEach((eventName) => {
    elements.dropZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      elements.dropZone.classList.add("is-dragover");
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    elements.dropZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      elements.dropZone.classList.remove("is-dragover");
    });
  });

  elements.dropZone.addEventListener("drop", (event) => {
    const file = event.dataTransfer?.files?.[0];
    readFile(file);
  });
}

syncControls();
bindControls();
render();
