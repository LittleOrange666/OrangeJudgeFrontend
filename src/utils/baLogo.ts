/*
 * The BA style's title logo, drawn at run time from the site name.
 *
 * generateLogo is adapted from nulla2011/bluearchive-logo (src/canvas.ts and src/settings.ts,
 * commit 08ae82cb5670aa5aeab6b4f9c1073149ab454b2e) by way of the ba-frontend-style skill's generator.js.
 * Copyright (c) 2023 nulla. MIT License; see src/assets/ba/brand-logo/LICENSE.txt.
 * Geometry and compositing are upstream's. The font differs: upstream's fonts are not bundled, so this uses
 * the same system font list as src/styles/ba-theme.css; the halo/cross images are imported so that Vite bundles them.
 */

import haloUrl from "@/assets/ba/brand-logo/halo.png";
import crossUrl from "@/assets/ba/brand-logo/cross.png";

async function loadImage(src: string) {
    const img = new Image();
    img.src = src;
    await img.decode();
    return img;
}

/** draws the logo, blue `left` then dark `right`, trimmed to its pixels */
async function generateLogo(left: string, right: string): Promise<HTMLCanvasElement> {
    const font = '800 84px "Segoe UI", "Microsoft JhengHei", "PingFang TC", "Noto Sans TC", sans-serif';
    await document.fonts.load(font, left + right);
    const [halo, cross] = await Promise.all([loadImage(haloUrl), loadImage(crossUrl)]);
    const canvas = document.createElement("canvas");
    canvas.height = 250;
    const c = canvas.getContext("2d")!;
    c.font = font;
    const l = c.measureText(left), r = c.measureText(right), tilt = -.4, base = 170;
    const wl = l.width - (base + l.fontBoundingBoxDescent) * tilt;
    const wr = r.width + (base - r.fontBoundingBoxAscent) * tilt;
    const middle = Math.max(450, wl + 10);
    canvas.width = Math.ceil(middle + Math.max(450, wr + 10));
    c.font = font;
    c.fillStyle = "#128AFA";
    c.textAlign = "end";
    c.setTransform(1, 0, tilt, 1, 0, 0);
    c.fillText(left, middle, base);
    c.resetTransform();
    const x = middle - 125 - 15;
    c.drawImage(halo, x, 0, 250, 250);
    c.fillStyle = "#2B2B2B";
    c.textAlign = "start";
    c.globalCompositeOperation = "destination-out";
    c.strokeStyle = "white";
    c.lineWidth = 12;
    c.setTransform(1, 0, tilt, 1, 0, 0);
    c.strokeText(right, middle, base);
    c.globalCompositeOperation = "source-over";
    c.fillText(right, middle, base);
    c.resetTransform();
    c.beginPath();
    [[284, 136], [321, 153], [159, 410], [148, 403]].forEach(([px, py], i) =>
        i ? c.lineTo(x + px / 2, py / 2) : c.moveTo(x + px / 2, py / 2));
    c.closePath();
    c.globalCompositeOperation = "destination-out";
    c.fill();
    c.globalCompositeOperation = "source-over";
    c.drawImage(cross, x, 0, 250, 250);
    // trim the transparent margins by the actual pixels, which also covers long asymmetric titles
    const pixels = c.getImageData(0, 0, canvas.width, 250).data;
    let x0 = canvas.width, y0 = 250, x1 = 0, y1 = 0;
    for (let y = 0; y < 250; y++) {
        for (let px = 0; px < canvas.width; px++) {
            if (pixels[(y * canvas.width + px) * 4 + 3]) {
                x0 = Math.min(x0, px);
                x1 = Math.max(x1, px);
                y0 = Math.min(y0, y);
                y1 = Math.max(y1, y);
            }
        }
    }
    const out = document.createElement("canvas");
    out.width = x1 - x0 + 21;
    out.height = y1 - y0 + 21;
    out.getContext("2d")!.drawImage(canvas, x0, y0, x1 - x0 + 1, y1 - y0 + 1, 10, 10, x1 - x0 + 1, y1 - y0 + 1);
    return out;
}

/**
 * Splits a name into the logo's blue and dark halves: at the last space, else at the last
 * lower-to-upper case change ("OrangeJudge" → "Orange" + "Judge"), else in the middle.
 * Returns null when the name is too short to split.
 */
export function splitLogoName(name: string): [string, string] | null {
    const trimmed = name.trim();
    const space = trimmed.lastIndexOf(" ");
    if (space > 0) return [trimmed.slice(0, space).trim(), trimmed.slice(space + 1)];
    const chars = Array.from(trimmed);
    for (let i = chars.length - 1; i > 0; i--) {
        if (/\p{Ll}/u.test(chars[i - 1]) && /\p{Lu}/u.test(chars[i])) {
            return [chars.slice(0, i).join(""), chars.slice(i).join("")];
        }
    }
    if (chars.length < 2) return null;
    const half = Math.ceil(chars.length / 2);
    return [chars.slice(0, half).join(""), chars.slice(half).join("")];
}

const cache = new Map<string, Promise<string | null>>();

/** the logo for `name` as a PNG data URL, or null when it cannot be drawn; cached per name */
export function logoFor(name: string): Promise<string | null> {
    let result = cache.get(name);
    if (!result) {
        const parts = splitLogoName(name);
        result = parts
            ? generateLogo(...parts).then(canvas => canvas.toDataURL("image/png")).catch(error => {
                console.error("BA logo generation failed", error);
                return null;
            })
            : Promise.resolve(null);
        cache.set(name, result);
    }
    return result;
}
