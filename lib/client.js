window.__ModuleLoader__.load({
	id: "dsh-image-skin",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		//#endregion
		let react = require("react");
		react = __toESM(react, 1);
		let react_jsx_runtime = require("react/jsx-runtime");
		let _deepseek_ai_dsh_client_runtime_client = require("@deepseek-ai/dsh-client-runtime/client");
		//#region \0dsh-image-skin-css:E:\2026项目\3 ai项目\星云\dsh-image-skin\src\client\studio.css.mjs
		const css = "[data-image-skin-studio],\n[data-image-skin-studio] * {\n  box-sizing: border-box;\n}\n\n[data-image-skin-studio] {\n  --skin-ui-accent: var(--dsw-alias-state-business-primary);\n  --skin-ui-background: var(--dsw-alias-bg-base);\n  --skin-ui-surface: var(--dsw-alias-bg-layer-1);\n  --skin-ui-raised: var(--dsw-alias-bg-layer-2);\n  --skin-ui-hover: var(--dsw-alias-interactive-bg-hover);\n  --skin-ui-border: var(--dsw-alias-border-l2);\n  --skin-ui-text: var(--dsw-alias-label-primary);\n  --skin-ui-muted: var(--dsw-alias-label-tertiary);\n  display: flex;\n  width: 100%;\n  max-width: 720px;\n  flex-direction: column;\n  gap: 20px;\n  padding-bottom: 28px;\n  color: var(--skin-ui-text);\n}\n\n[data-image-skin-studio] button,\n[data-image-skin-studio] input {\n  font: inherit;\n}\n\n[data-skin-header],\n[data-skin-footer],\n[data-skin-preview],\n[data-skin-setting-row],\n[data-skin-range] {\n  display: flex;\n  align-items: center;\n}\n\n[data-skin-header] {\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 18px;\n}\n\n[data-skin-header] h2,\n[data-skin-heading] h3 {\n  margin: 0;\n  color: var(--skin-ui-text);\n  font-weight: 600;\n}\n\n[data-skin-header] h2 { font-size: 16px; line-height: 24px; }\n[data-skin-heading] h3 { font-size: 14px; line-height: 22px; }\n[data-skin-header] p,\n[data-skin-heading] p {\n  margin: 3px 0 0;\n  color: var(--skin-ui-muted);\n}\n[data-skin-header] p { font-size: 14px; line-height: 22px; }\n[data-skin-heading] p { font-size: 12px; line-height: 18px; }\n\n[data-skin-section] {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  gap: 10px;\n}\n\n[data-skin-button],\n[data-skin-dropzone],\n[data-skin-segmented] button {\n  border: 1px solid var(--skin-ui-border);\n  color: var(--skin-ui-text);\n  background: var(--skin-ui-surface);\n  cursor: pointer;\n}\n\n[data-skin-button] {\n  min-height: 34px;\n  flex: 0 0 auto;\n  padding: 5px 12px;\n  border-radius: 8px;\n}\n\n[data-skin-button][data-variant=\"primary\"] {\n  border-color: transparent;\n  color: white;\n  background: var(--skin-ui-accent);\n}\n\n[data-skin-button]:disabled,\n[data-skin-dropzone]:disabled {\n  cursor: default;\n  opacity: 0.5;\n}\n\n[data-skin-button]:not(:disabled):hover,\n[data-skin-segmented] button:hover {\n  background: var(--skin-ui-hover);\n}\n\n[data-skin-button][data-variant=\"primary\"]:not(:disabled):hover {\n  filter: brightness(0.94);\n  background: var(--skin-ui-accent);\n}\n\n[data-skin-dropzone] {\n  display: grid;\n  min-height: 148px;\n  place-items: center;\n  gap: 5px;\n  border-style: dashed;\n  border-radius: 12px;\n  color: var(--skin-ui-muted);\n}\n\n[data-skin-dropzone] span { font-size: 26px; font-weight: 300; }\n\n[data-skin-preview] {\n  position: relative;\n  min-height: 210px;\n  justify-content: center;\n  overflow: hidden;\n  border: 1px solid var(--skin-ui-border);\n  border-radius: 12px;\n  background: var(--skin-ui-raised);\n}\n\n[data-skin-preview] img {\n  width: 100%;\n  height: 250px;\n  object-fit: cover;\n}\n\n[data-skin-preview] [data-skin-button] {\n  position: absolute;\n  right: 12px;\n  bottom: 12px;\n  border-color: rgb(255 255 255 / 0.22);\n  color: white;\n  background: rgb(20 20 20 / 0.58);\n  backdrop-filter: blur(14px);\n}\n\n[data-skin-controls] {\n  display: grid;\n  overflow: hidden;\n  border: 1px solid var(--skin-ui-border);\n  border-radius: 11px;\n  background: var(--skin-ui-surface);\n}\n\n[data-skin-setting-row],\n[data-skin-range] {\n  min-height: 52px;\n  gap: 12px;\n  padding: 8px 12px;\n  border-bottom: 1px solid var(--skin-ui-border);\n}\n\n[data-skin-controls] > :last-child { border-bottom: 0; }\n[data-skin-setting-row] > span,\n[data-skin-range] > span { min-width: 128px; font-size: 14px; font-weight: 500; }\n\n[data-skin-segmented] {\n  display: inline-flex;\n  margin-left: auto;\n  padding: 3px;\n  border-radius: 8px;\n  background: var(--skin-ui-raised);\n}\n\n[data-skin-segmented] button {\n  min-height: 28px;\n  padding: 3px 12px;\n  border: 0;\n  border-radius: 6px;\n  color: var(--skin-ui-muted);\n  background: transparent;\n}\n\n[data-skin-segmented] button[data-selected=\"true\"] {\n  color: var(--skin-ui-text);\n  background: var(--skin-ui-surface);\n  box-shadow: 0 1px 4px rgb(0 0 0 / 0.08);\n}\n\n[data-skin-range] input {\n  width: 100%;\n  min-width: 120px;\n  accent-color: var(--skin-ui-accent);\n}\n\n[data-skin-range] output {\n  width: 46px;\n  color: var(--skin-ui-muted);\n  font-size: 12px;\n  text-align: right;\n}\n\n[data-skin-palette] {\n  display: grid;\n  height: 34px;\n  grid-template-columns: repeat(8, minmax(0, 1fr));\n  overflow: hidden;\n  border: 1px solid var(--skin-ui-border);\n  border-radius: 9px;\n}\n\n[data-skin-palette] span { min-width: 0; }\n\n[data-skin-footer] {\n  min-height: 40px;\n  justify-content: space-between;\n  gap: 16px;\n}\n\n[data-skin-footer] p {\n  margin: 0;\n  color: var(--skin-ui-muted);\n  font-size: 12px;\n  line-height: 18px;\n}\n\n[data-skin-footer] p[data-status=\"error\"] {\n  color: var(--dsw-alias-state-error-primary);\n}\n\n[data-image-skin-studio] button:focus-visible,\n[data-image-skin-studio] input:focus-visible {\n  outline: 2px solid var(--skin-ui-accent);\n  outline-offset: 2px;\n}\n\nhtml[data-dsh-image-skin=\"active\"],\nhtml[data-dsh-image-skin=\"active\"] body {\n  min-height: 100%;\n  background-color: var(--dsh-skin-background-color) !important;\n}\n\nhtml[data-dsh-image-skin=\"active\"] body {\n  background-image: var(--dsh-skin-background-stack) !important;\n  background-repeat: no-repeat !important;\n  background-position: var(--dsh-skin-background-position) !important;\n  background-size: cover !important;\n  background-attachment: fixed !important;\n}\n\nhtml[data-dsh-image-skin=\"active\"] body > div {\n  background: transparent !important;\n}\n\nhtml[data-dsh-image-skin=\"active\"] aside,\nhtml[data-dsh-image-skin=\"active\"] nav,\nhtml[data-dsh-image-skin=\"active\"] main {\n  -webkit-backdrop-filter: blur(var(--dsh-skin-blur)) saturate(var(--dsh-skin-saturation));\n  backdrop-filter: blur(var(--dsh-skin-blur)) saturate(var(--dsh-skin-saturation));\n}\n\n@media (max-width: 900px) {\n  html[data-dsh-image-skin=\"active\"] body {\n    background-position: center !important;\n  }\n}\n\n@media (max-width: 620px) {\n  [data-skin-setting-row],\n  [data-skin-range] { align-items: stretch; flex-direction: column; }\n  [data-skin-segmented] { align-self: flex-start; margin-left: 0; }\n  [data-skin-range] output { width: auto; text-align: left; }\n}\n";
		const tagId = "dsh-image-skin/studio.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-image-skin";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		const DEFAULT_PALETTE = {
			accent: "#6B7280",
			background: "#F3F1ED",
			border: "#FFFFFF",
			card: "#ECE9E3",
			sidebar: "#292725",
			textPrimary: "#262421",
			textSecondary: "#625E58",
			workspace: "#F3F1ED"
		};
		const DEFAULT_IMAGE_SKIN_SETTINGS = {
			version: 1,
			enabled: false,
			assetId: null,
			imageName: null,
			mode: "light",
			subjectSide: "right",
			focalX: .82,
			focalY: .44,
			reserveRatio: .34,
			blurPx: 26,
			workspaceOpacity: .62,
			cardOpacity: .74,
			sidebarOpacity: .82,
			readingVeilOpacity: .24,
			saturation: .86,
			palette: DEFAULT_PALETTE
		};
		const HEX_COLOR = /^#[\dA-F]{6}$/i;
		function isHexColor(value) {
			return typeof value === "string" && HEX_COLOR.test(value);
		}
		function clamp(value, min, max) {
			return Math.min(max, Math.max(min, value));
		}
		function numberIn(value, fallback, min, max) {
			return typeof value === "number" && Number.isFinite(value) ? clamp(value, min, max) : fallback;
		}
		function decodePalette(value) {
			if (value === null || typeof value !== "object") return void 0;
			const record = value;
			const keys = Object.keys(DEFAULT_PALETTE);
			if (!keys.every((key) => isHexColor(record[key]))) return void 0;
			return Object.fromEntries(keys.map((key) => [key, String(record[key]).toUpperCase()]));
		}
		function decodeImageSkinSettings(value) {
			if (value === null || typeof value !== "object") return void 0;
			const record = value;
			const palette = decodePalette(record.palette);
			if (record.version !== 1 || palette === void 0) return void 0;
			return {
				version: 1,
				enabled: record.enabled === true,
				assetId: typeof record.assetId === "string" ? record.assetId : null,
				imageName: typeof record.imageName === "string" ? record.imageName : null,
				mode: record.mode === "dark" ? "dark" : "light",
				subjectSide: record.subjectSide === "left" ? "left" : "right",
				focalX: numberIn(record.focalX, DEFAULT_IMAGE_SKIN_SETTINGS.focalX, 0, 1),
				focalY: numberIn(record.focalY, DEFAULT_IMAGE_SKIN_SETTINGS.focalY, 0, 1),
				reserveRatio: numberIn(record.reserveRatio, .34, .2, .45),
				blurPx: numberIn(record.blurPx, 26, 0, 40),
				workspaceOpacity: numberIn(record.workspaceOpacity, .62, .35, .9),
				cardOpacity: numberIn(record.cardOpacity, .74, .45, .96),
				sidebarOpacity: numberIn(record.sidebarOpacity, .82, .5, .98),
				readingVeilOpacity: numberIn(record.readingVeilOpacity, .24, 0, .65),
				saturation: numberIn(record.saturation, .86, .5, 1.2),
				palette
			};
		}
		//#endregion
		//#region src/client/image-analyzer.ts
		function clampChannel(value) {
			return Math.max(0, Math.min(255, Math.round(value)));
		}
		function hex({ r, g, b }) {
			return `#${[
				r,
				g,
				b
			].map((value) => clampChannel(value).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
		}
		function mix$1(first, second, weight) {
			return {
				r: first.r * weight + second.r * (1 - weight),
				g: first.g * weight + second.g * (1 - weight),
				b: first.b * weight + second.b * (1 - weight)
			};
		}
		function luminance({ r, g, b }) {
			const linear = [
				r,
				g,
				b
			].map((value) => {
				const channel = value / 255;
				return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
			});
			return linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722;
		}
		function saturation(color) {
			const channels = [
				color.r,
				color.g,
				color.b
			].map((value) => value / 255);
			const high = Math.max(...channels);
			const low = Math.min(...channels);
			if (high === low) return 0;
			const lightness = (high + low) / 2;
			return (high - low) / (1 - Math.abs(2 * lightness - 1));
		}
		function contrast(first, second) {
			const [high, low] = [luminance(first), luminance(second)].sort((a, b) => b - a);
			return (high + .05) / (low + .05);
		}
		function ensureContrast(foreground, background, target = 4.5) {
			if (contrast(foreground, background) >= target) return foreground;
			const toward = luminance(background) > .42 ? {
				r: 18,
				g: 18,
				b: 18
			} : {
				r: 244,
				g: 244,
				b: 244
			};
			let result = foreground;
			for (let step = 1; step <= 10; step += 1) {
				result = mix$1(toward, foreground, step / 10);
				if (contrast(result, background) >= target) return result;
			}
			return toward;
		}
		function analyzePixels(data) {
			const colors = [];
			let total = {
				r: 0,
				g: 0,
				b: 0
			};
			for (let index = 0; index < data.length; index += 16) {
				if ((data[index + 3] ?? 0) < 180) continue;
				const color = {
					r: data[index] ?? 0,
					g: data[index + 1] ?? 0,
					b: data[index + 2] ?? 0
				};
				colors.push(color);
				total = {
					r: total.r + color.r,
					g: total.g + color.g,
					b: total.b + color.b
				};
			}
			if (colors.length === 0) throw new Error("The image contains no visible pixels.");
			const average = {
				r: total.r / colors.length,
				g: total.g / colors.length,
				b: total.b / colors.length
			};
			const sorted = [...colors].sort((a, b) => luminance(a) - luminance(b));
			const darkest = sorted[Math.floor(sorted.length * .12)] ?? average;
			const accent = [...colors].filter((color) => luminance(color) > .06 && luminance(color) < .88).sort((a, b) => saturation(b) - saturation(a))[0] ?? average;
			const mode = luminance(average) > .5 ? "light" : "dark";
			const lightNeutral = mix$1(average, {
				r: 250,
				g: 248,
				b: 244
			}, .18);
			const darkNeutral = mix$1(darkest, {
				r: 18,
				g: 20,
				b: 24
			}, .42);
			const background = mode === "light" ? lightNeutral : darkNeutral;
			const textPrimary = ensureContrast(mode === "light" ? mix$1(darkest, {
				r: 28,
				g: 27,
				b: 25
			}, .35) : mix$1(lightNeutral, {
				r: 244,
				g: 244,
				b: 242
			}, .35), background);
			const textSecondary = ensureContrast(mix$1(textPrimary, background, .68), background, 3);
			const sidebar = mode === "light" ? mix$1(darkest, {
				r: 28,
				g: 29,
				b: 31
			}, .52) : mix$1(darkest, {
				r: 9,
				g: 12,
				b: 16
			}, .55);
			const card = mode === "light" ? mix$1(lightNeutral, {
				r: 255,
				g: 255,
				b: 255
			}, .72) : mix$1(background, {
				r: 255,
				g: 255,
				b: 255
			}, .88);
			return {
				mode,
				palette: {
					accent: hex(mix$1(accent, mode === "light" ? darkest : lightNeutral, .78)),
					background: hex(background),
					border: mode === "light" ? "#FFFFFF" : hex(mix$1(lightNeutral, background, .3)),
					card: hex(card),
					sidebar: hex(sidebar),
					textPrimary: hex(textPrimary),
					textSecondary: hex(textSecondary),
					workspace: hex(mix$1(background, card, .78))
				}
			};
		}
		async function loadImage(file) {
			if (typeof createImageBitmap === "function") return createImageBitmap(file, { imageOrientation: "from-image" });
			const url = URL.createObjectURL(file);
			try {
				return await new Promise((resolve, reject) => {
					const image = new Image();
					image.onload = () => resolve(image);
					image.onerror = () => reject(/* @__PURE__ */ new Error("Unable to decode the image."));
					image.src = url;
				});
			} finally {
				URL.revokeObjectURL(url);
			}
		}
		async function analyzeImage(file) {
			const image = await loadImage(file);
			const scale = Math.min(1, 96 / Math.max(image.width, image.height));
			const width = Math.max(1, Math.round(image.width * scale));
			const height = Math.max(1, Math.round(image.height * scale));
			const canvas = document.createElement("canvas");
			canvas.width = width;
			canvas.height = height;
			const context = canvas.getContext("2d", { willReadFrequently: true });
			if (context === null) throw new Error("Canvas is unavailable.");
			context.drawImage(image, 0, 0, width, height);
			if ("close" in image && typeof image.close === "function") image.close();
			return analyzePixels(context.getImageData(0, 0, width, height).data);
		}
		//#endregion
		//#region src/client/ImageSkinStudio.tsx
		function RangeControl({ label, max, min, onChange, step, value }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
				"data-skin-range": true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: label }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "range",
						min,
						max,
						step,
						value,
						onChange: (event) => onChange(Number(event.currentTarget.value))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("output", { children: step < 1 ? `${Math.round(value * 100)}%` : `${value}px` })
				]
			});
		}
		function ImageSkinStudio({ applySkin, resetSkin, t, updateSettings, uploadImage, useStore }) {
			const error = useStore((state) => state.error);
			const imageUrl = useStore((state) => state.imageUrl);
			const settings = useStore((state) => state.settings);
			const status = useStore((state) => state.status);
			const inputRef = react.useRef(null);
			const busy = status === "analyzing" || status === "applying" || status === "loading";
			const chooseFile = () => inputRef.current?.click();
			const handleFile = (file) => {
				if (file !== void 0) uploadImage(file);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				"data-image-skin-studio": true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
						"data-skin-header": true,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: t("title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("description") })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							"data-skin-button": true,
							"data-variant": "secondary",
							type: "button",
							onClick: () => void resetSkin(),
							children: t("action.reset")
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						"data-skin-section": true,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								"data-skin-heading": true,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("upload.title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("upload.description") })]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								ref: inputRef,
								hidden: true,
								type: "file",
								accept: "image/png,image/jpeg,image/webp",
								onChange: (event) => {
									handleFile(event.currentTarget.files?.[0]);
									event.currentTarget.value = "";
								}
							}),
							imageUrl === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								"data-skin-dropzone": true,
								type: "button",
								disabled: busy,
								onClick: chooseFile,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "＋"
								}), t("upload.empty")]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								"data-skin-preview": true,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
									alt: t("preview.alt"),
									src: imageUrl,
									style: { objectPosition: `${settings.focalX * 100}% ${settings.focalY * 100}%` }
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									"data-skin-button": true,
									type: "button",
									disabled: busy,
									onClick: chooseFile,
									children: t("upload.replace")
								})]
							})
						]
					}),
					imageUrl !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						"data-skin-section": true,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							"data-skin-heading": true,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("control.title") })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							"data-skin-controls": true,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									"data-skin-setting-row": true,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("control.subjectSide") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										"data-skin-segmented": true,
										children: ["left", "right"].map((side) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											"aria-pressed": settings.subjectSide === side,
											"data-selected": settings.subjectSide === side ? "true" : "false",
											type: "button",
											onClick: () => updateSettings({
												subjectSide: side,
												focalX: side === "right" ? .82 : .18
											}),
											children: t(`control.${side}`)
										}, side))
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									"data-skin-setting-row": true,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("control.mode") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										"data-skin-segmented": true,
										children: ["light", "dark"].map((mode) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											"aria-pressed": settings.mode === mode,
											"data-selected": settings.mode === mode ? "true" : "false",
											type: "button",
											onClick: () => updateSettings({ mode }),
											children: t(`mode.${mode}`)
										}, mode))
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(RangeControl, {
									label: t("control.focalX"),
									min: 0,
									max: 1,
									step: .01,
									value: settings.focalX,
									onChange: (focalX) => updateSettings({ focalX })
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(RangeControl, {
									label: t("control.focalY"),
									min: 0,
									max: 1,
									step: .01,
									value: settings.focalY,
									onChange: (focalY) => updateSettings({ focalY })
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(RangeControl, {
									label: t("control.glass"),
									min: 0,
									max: 40,
									step: 1,
									value: settings.blurPx,
									onChange: (blurPx) => updateSettings({ blurPx })
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(RangeControl, {
									label: t("control.veil"),
									min: 0,
									max: .65,
									step: .01,
									value: settings.readingVeilOpacity,
									onChange: (readingVeilOpacity) => updateSettings({ readingVeilOpacity })
								})
							]
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						"data-skin-section": true,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							"data-skin-heading": true,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("palette.title") })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							"data-skin-palette": true,
							"aria-label": t("palette.title"),
							children: Object.entries(settings.palette).map(([name, color]) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								title: `${name}: ${color}`,
								style: { backgroundColor: color }
							}, name))
						})]
					})] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("footer", {
						"data-skin-footer": true,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							"aria-live": "polite",
							"data-status": status,
							children: status === "error" ? `${t("status.error")}：${error ?? ""}` : t(`status.${status}`)
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							"data-skin-button": true,
							"data-variant": "primary",
							type: "button",
							disabled: imageUrl === null || busy,
							onClick: () => void applySkin(),
							children: t("action.apply")
						})]
					})
				]
			});
		}
		//#endregion
		//#region src/client/locales.ts
		const NS = "dsh.image-skin";
		const zh = {
			nav: "图片皮肤",
			title: "图片皮肤",
			description: "上传一张图片，自动生成克制的背景、配色和毛玻璃材质",
			"upload.title": "底图",
			"upload.description": "支持 PNG、JPEG、WebP，图片仅保存在当前浏览器",
			"upload.empty": "选择一张图片",
			"upload.replace": "更换图片",
			"preview.alt": "当前皮肤预览",
			"control.title": "构图与材质",
			"control.subjectSide": "主体位置",
			"control.left": "左侧",
			"control.right": "右侧",
			"control.focalX": "水平焦点",
			"control.focalY": "垂直焦点",
			"control.glass": "毛玻璃强度",
			"control.veil": "阅读遮罩",
			"control.mode": "阅读模式",
			"mode.light": "浅色",
			"mode.dark": "深色",
			"palette.title": "自动提取配色",
			"action.apply": "应用皮肤",
			"action.reset": "恢复默认",
			"status.idle": "等待上传图片",
			"status.loading": "正在恢复上次皮肤…",
			"status.analyzing": "正在分析图片色调…",
			"status.preview": "预览已生成，确认后应用",
			"status.applying": "正在保存…",
			"status.active": "皮肤已应用",
			"status.error": "处理失败",
			"error.type": "请选择 PNG、JPEG 或 WebP 图片",
			"error.size": "图片不能超过 12 MB"
		};
		const en = {
			nav: "Image Skin",
			title: "Image Skin",
			description: "Turn one image into restrained background, color, and glass materials",
			"upload.title": "Source image",
			"upload.description": "PNG, JPEG, or WebP. The image stays in this browser.",
			"upload.empty": "Choose an image",
			"upload.replace": "Replace image",
			"preview.alt": "Current skin preview",
			"control.title": "Composition and material",
			"control.subjectSide": "Subject side",
			"control.left": "Left",
			"control.right": "Right",
			"control.focalX": "Horizontal focus",
			"control.focalY": "Vertical focus",
			"control.glass": "Glass strength",
			"control.veil": "Reading veil",
			"control.mode": "Reading mode",
			"mode.light": "Light",
			"mode.dark": "Dark",
			"palette.title": "Extracted palette",
			"action.apply": "Apply skin",
			"action.reset": "Reset",
			"status.idle": "Upload an image to begin",
			"status.loading": "Restoring the previous skin…",
			"status.analyzing": "Analyzing image colors…",
			"status.preview": "Preview ready. Apply when it looks right.",
			"status.applying": "Saving…",
			"status.active": "Skin applied",
			"status.error": "Processing failed",
			"error.type": "Choose a PNG, JPEG, or WebP image",
			"error.size": "Image must be under 12 MB"
		};
		//#endregion
		//#region src/client/persistence.ts
		const IMAGE_SKIN_STORAGE_KEY = "dsh-image-skin/settings/v1";
		const DATABASE_NAME = "dsh-image-skin";
		const ASSET_STORE = "assets";
		function browserSkinStorage() {
			try {
				return globalThis.localStorage;
			} catch {
				return;
			}
		}
		function loadImageSkinSettings(storage) {
			if (storage === void 0) return structuredClone(DEFAULT_IMAGE_SKIN_SETTINGS);
			try {
				const raw = storage.getItem(IMAGE_SKIN_STORAGE_KEY);
				return raw === null ? structuredClone(DEFAULT_IMAGE_SKIN_SETTINGS) : decodeImageSkinSettings(JSON.parse(raw)) ?? structuredClone(DEFAULT_IMAGE_SKIN_SETTINGS);
			} catch {
				return structuredClone(DEFAULT_IMAGE_SKIN_SETTINGS);
			}
		}
		function saveImageSkinSettings(storage, settings) {
			if (storage === void 0) return false;
			try {
				storage.setItem(IMAGE_SKIN_STORAGE_KEY, JSON.stringify(settings));
				return true;
			} catch {
				return false;
			}
		}
		function openDatabase() {
			return new Promise((resolve, reject) => {
				if (globalThis.indexedDB === void 0) {
					reject(/* @__PURE__ */ new Error("IndexedDB is unavailable."));
					return;
				}
				const request = globalThis.indexedDB.open(DATABASE_NAME, 1);
				request.onupgradeneeded = () => {
					if (!request.result.objectStoreNames.contains(ASSET_STORE)) request.result.createObjectStore(ASSET_STORE);
				};
				request.onsuccess = () => resolve(request.result);
				request.onerror = () => reject(request.error ?? /* @__PURE__ */ new Error("Unable to open image storage."));
			});
		}
		async function assetRequest(mode, operation) {
			const database = await openDatabase();
			try {
				return await new Promise((resolve, reject) => {
					const request = operation(database.transaction(ASSET_STORE, mode).objectStore(ASSET_STORE));
					request.onsuccess = () => resolve(request.result);
					request.onerror = () => reject(request.error ?? /* @__PURE__ */ new Error("Image storage failed."));
				});
			} finally {
				database.close();
			}
		}
		async function saveImageAsset(id, blob) {
			await assetRequest("readwrite", (store) => store.put(blob, id));
		}
		async function loadImageAsset(id) {
			return assetRequest("readonly", (store) => store.get(id));
		}
		async function deleteImageAsset(id) {
			await assetRequest("readwrite", (store) => store.delete(id));
		}
		//#endregion
		//#region src/client/skin-runtime.ts
		const ROOT_ATTRIBUTE = "data-dsh-image-skin";
		const VARIABLES = [
			"--dsh-skin-background-stack",
			"--dsh-skin-background-color",
			"--dsh-skin-background-position",
			"--dsh-skin-blur",
			"--dsh-skin-saturation"
		];
		function rgba(hex, opacity) {
			const channels = [
				1,
				3,
				5
			].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));
			return `rgb(${channels[0]} ${channels[1]} ${channels[2]} / ${opacity})`;
		}
		function safeUrl(url) {
			return url.replaceAll("\"", "%22").replaceAll("\\", "%5C");
		}
		function createSkinRuntime(documentRef = document) {
			const root = documentRef.documentElement;
			const originalAttribute = root.getAttribute(ROOT_ATTRIBUTE);
			const originals = /* @__PURE__ */ new Map();
			for (const variable of VARIABLES) originals.set(variable, {
				value: root.style.getPropertyValue(variable),
				priority: root.style.getPropertyPriority(variable)
			});
			const apply = (settings, imageUrl) => {
				const { palette } = settings;
				const side = settings.subjectSide;
				const direction = side === "right" ? "to right" : "to left";
				const opaqueStop = Math.round((1 - settings.reserveRatio) * 100);
				const featherStop = Math.min(92, opaqueStop + 16);
				const veil = `linear-gradient(${direction}, ${rgba(palette.background, settings.readingVeilOpacity + .48)} 0%, ${rgba(palette.background, settings.readingVeilOpacity)} ${opaqueStop}%, transparent ${featherStop}%)`;
				const edge = `radial-gradient(circle at ${side === "right" ? "12% 4%" : "88% 4%"}, ${rgba(palette.border, .08)}, transparent 34%)`;
				root.setAttribute(ROOT_ATTRIBUTE, "active");
				root.style.setProperty("--dsh-skin-background-stack", `${edge}, ${veil}, url("${safeUrl(imageUrl)}")`);
				root.style.setProperty("--dsh-skin-background-color", palette.background);
				root.style.setProperty("--dsh-skin-background-position", `${Math.round(settings.focalX * 100)}% ${Math.round(settings.focalY * 100)}%`);
				root.style.setProperty("--dsh-skin-blur", `${settings.blurPx}px`);
				root.style.setProperty("--dsh-skin-saturation", String(settings.saturation));
			};
			const clear = () => {
				if (originalAttribute === null) root.removeAttribute(ROOT_ATTRIBUTE);
				else root.setAttribute(ROOT_ATTRIBUTE, originalAttribute);
				for (const variable of VARIABLES) {
					const original = originals.get(variable);
					if (original.value === "") root.style.removeProperty(variable);
					else root.style.setProperty(variable, original.value, original.priority);
				}
			};
			return {
				apply,
				clear
			};
		}
		//#endregion
		//#region src/client/store.ts
		function createImageSkinStore(initialSettings = DEFAULT_IMAGE_SKIN_SETTINGS) {
			return (0, _deepseek_ai_dsh_client_runtime_client.defineStore)({
				init: () => ({
					error: null,
					imageUrl: null,
					settings: structuredClone(initialSettings),
					status: initialSettings.enabled ? "loading" : "idle"
				}),
				actions: {
					syncSettings: (draft, settings) => {
						draft.settings = structuredClone(settings);
					},
					syncImageUrl: (draft, imageUrl) => {
						draft.imageUrl = imageUrl;
					},
					setStatus: (draft, status, error = null) => {
						draft.status = status;
						draft.error = error;
					}
				}
			});
		}
		//#endregion
		//#region src/client/theme-tokens.ts
		function channels(hex) {
			return [
				1,
				3,
				5
			].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));
		}
		function alpha(hex, opacity) {
			const [r, g, b] = channels(hex);
			return `rgb(${r} ${g} ${b} / ${opacity})`;
		}
		function mix(first, amount, second) {
			return `color-mix(in oklch, ${first} ${amount}%, ${second})`;
		}
		function buildSkinTokenOverrides(settings) {
			const colors = settings.palette;
			const same = (value) => ({
				light: value,
				dark: value
			});
			const workspace = alpha(colors.workspace, settings.workspaceOpacity);
			const card = alpha(colors.card, settings.cardOpacity);
			const sidebar = alpha(colors.sidebar, settings.sidebarOpacity);
			return {
				"--dsw-alias-bg-base": same(workspace),
				"--dsw-alias-bg-layer-1": same(card),
				"--dsw-alias-bg-layer-2": same(alpha(colors.card, Math.min(.98, settings.cardOpacity + .08))),
				"--dsw-alias-bg-layer-3": same(alpha(colors.card, Math.min(.99, settings.cardOpacity + .13))),
				"--dsw-alias-bg-module-platform": same(card),
				"--dsw-alias-bg-overlay": same(alpha(colors.card, .96)),
				"--dsw-alias-border-l1": same(alpha(colors.border, .1)),
				"--dsw-alias-border-l2": same(alpha(colors.border, .16)),
				"--dsw-alias-border-l3": same(alpha(colors.border, .23)),
				"--dsw-alias-border-l4": same(alpha(colors.border, .32)),
				"--dsw-alias-brand-primary": same(colors.accent),
				"--dsw-alias-button-info-fill": same(colors.accent),
				"--dsw-alias-button-info-hover": same(mix(colors.accent, 82, colors.textPrimary)),
				"--dsw-alias-label-primary": same(colors.textPrimary),
				"--dsw-alias-label-secondary": same(colors.textSecondary),
				"--dsw-alias-label-tertiary": same(mix(colors.textSecondary, 74, colors.background)),
				"--dsw-alias-label-caption": same(mix(colors.textSecondary, 62, colors.background)),
				"--dsw-alias-label-dimmed": same(mix(colors.textSecondary, 46, colors.background)),
				"--dsw-alias-markdown-inline-code": same(alpha(colors.card, .88)),
				"--dsw-alias-state-business-primary": same(colors.accent),
				"--dsw-alias-state-business-tertiary": same(alpha(colors.accent, .14)),
				"--dsw-alias-interactive-bg-hover": same(alpha(colors.textPrimary, .07)),
				"--dsw-alias-interactive-bg-hover-solid": same(alpha(colors.card, .9)),
				"--dsw-alias-interactive-bg-hover-accent": same(alpha(colors.accent, .15)),
				"--dsw-alias-interactive-bg-active": same(alpha(colors.textPrimary, .11)),
				"--dsw-specific-sidebar-fill": same(sidebar),
				"--dsw-specific-sidebar-nav-item-active-accent": same(alpha(colors.accent, .2)),
				"--dsw-specific-sidebar-nav-item-active": same(alpha(colors.textPrimary, .12)),
				"--dsw-specific-sidebar-nav-item-hover": same(alpha(colors.textPrimary, .08)),
				"--dsw-specific-bubble": same(alpha(colors.card, .74)),
				"--dsw-specific-bubble-highlight": same(alpha(colors.accent, .2)),
				"--dsw-static-deepseek-500": same(colors.accent),
				"--dsw-static-deepseek-200": same(alpha(colors.accent, .38))
			};
		}
		//#endregion
		//#region src/client/index.tsx
		const PLUGIN_ID = "dsh-image-skin";
		const MAX_IMAGE_BYTES = 12582912;
		const ACCEPTED_IMAGE_TYPES = /* @__PURE__ */ new Set([
			"image/png",
			"image/jpeg",
			"image/webp"
		]);
		const inject = [
			"slots",
			"locale",
			"theme"
		];
		function cloneSettings(settings) {
			return structuredClone(settings);
		}
		function newAssetId() {
			return typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
		}
		function apply(ctx) {
			const storage = browserSkinStorage();
			let committedSettings = loadImageSkinSettings(storage);
			let currentSettings = cloneSettings(committedSettings);
			let imageUrl = null;
			let objectUrl = null;
			let actions;
			let releaseOverride = () => {};
			const originalPreference = ctx.theme.getTheme().preference;
			const runtime = createSkinRuntime();
			const store = createImageSkinStore(currentSettings);
			const setStatus = (status, error = null) => {
				actions?.setStatus(status, error);
			};
			const syncStore = () => {
				actions?.syncSettings(currentSettings);
				actions?.syncImageUrl(imageUrl);
			};
			const replaceObjectUrl = (blob) => {
				if (objectUrl !== null) URL.revokeObjectURL(objectUrl);
				objectUrl = blob === null ? null : URL.createObjectURL(blob);
				imageUrl = objectUrl;
				syncStore();
			};
			const clearPreview = () => {
				releaseOverride();
				releaseOverride = () => {};
				runtime.clear();
			};
			const applyPreview = () => {
				clearPreview();
				if (!currentSettings.enabled || imageUrl === null) return;
				releaseOverride = ctx.theme.overrideTokens(PLUGIN_ID, buildSkinTokenOverrides(currentSettings));
				runtime.apply(currentSettings, imageUrl);
				ctx.theme.setTheme(currentSettings.mode);
			};
			const updateSettings = (patch) => {
				currentSettings = {
					...currentSettings,
					...patch
				};
				syncStore();
				applyPreview();
				setStatus("preview");
			};
			const uploadImage = async (file) => {
				if (!ACCEPTED_IMAGE_TYPES.has(file.type)) {
					setStatus("error", "请选择 PNG、JPEG 或 WebP 图片");
					return;
				}
				if (file.size > MAX_IMAGE_BYTES) {
					setStatus("error", "图片不能超过 12 MB");
					return;
				}
				setStatus("analyzing");
				try {
					const analysis = await analyzeImage(file);
					const assetId = newAssetId();
					await saveImageAsset(assetId, file);
					const previousDraftId = currentSettings.assetId;
					if (previousDraftId !== null && previousDraftId !== committedSettings.assetId) await deleteImageAsset(previousDraftId).catch(() => void 0);
					currentSettings = {
						...currentSettings,
						enabled: true,
						assetId,
						imageName: file.name,
						mode: analysis.mode,
						palette: analysis.palette
					};
					replaceObjectUrl(file);
					applyPreview();
					syncStore();
					setStatus("preview");
				} catch (error) {
					setStatus("error", error instanceof Error ? error.message : "无法处理图片");
				}
			};
			const applySkin = async () => {
				if (currentSettings.assetId === null || imageUrl === null) return;
				setStatus("applying");
				try {
					const previousId = committedSettings.assetId;
					currentSettings = {
						...currentSettings,
						enabled: true
					};
					if (!saveImageSkinSettings(storage, currentSettings)) throw new Error("浏览器无法保存设置，当前预览仍然有效");
					committedSettings = cloneSettings(currentSettings);
					syncStore();
					applyPreview();
					if (previousId !== null && previousId !== currentSettings.assetId) await deleteImageAsset(previousId).catch(() => void 0);
					setStatus("active");
				} catch (error) {
					setStatus("error", error instanceof Error ? error.message : "保存失败");
				}
			};
			const resetSkin = async () => {
				setStatus("applying");
				const assetIds = new Set([currentSettings.assetId, committedSettings.assetId].filter((id) => id !== null));
				clearPreview();
				replaceObjectUrl(null);
				ctx.theme.setTheme(originalPreference);
				currentSettings = cloneSettings(DEFAULT_IMAGE_SKIN_SETTINGS);
				committedSettings = cloneSettings(DEFAULT_IMAGE_SKIN_SETTINGS);
				saveImageSkinSettings(storage, committedSettings);
				syncStore();
				await Promise.all([...assetIds].map((id) => deleteImageAsset(id).catch(() => void 0)));
				setStatus("idle");
			};
			const hydrate = async () => {
				if (!committedSettings.enabled || committedSettings.assetId === null) {
					setStatus("idle");
					return;
				}
				setStatus("loading");
				try {
					const blob = await loadImageAsset(committedSettings.assetId);
					if (blob === void 0) throw new Error("找不到已保存的底图，请重新上传");
					replaceObjectUrl(blob);
					applyPreview();
					setStatus("active");
				} catch (error) {
					clearPreview();
					setStatus("error", error instanceof Error ? error.message : "恢复皮肤失败");
				}
			};
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "dsh-image-skin: dictionaries");
			ctx.effect(() => {
				hydrate();
				return () => {
					clearPreview();
					replaceObjectUrl(null);
					ctx.theme.setTheme(originalPreference);
				};
			}, "dsh-image-skin: runtime");
			const injectProps = (bound) => {
				actions = bound;
				syncStore();
				if (imageUrl !== null && currentSettings.enabled) setStatus("active");
				return {
					applySkin,
					resetSkin,
					updateSettings,
					uploadImage
				};
			};
			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: PLUGIN_ID,
				order: 5,
				label: () => ctx.locale.bind(NS)("nav"),
				store,
				locale: NS,
				inject: injectProps
			}, ImageSkinStudio));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map