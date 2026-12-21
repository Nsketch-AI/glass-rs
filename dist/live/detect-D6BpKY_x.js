//#region vendor/moerat/src/scene/ios/detect.ts
var e = () => typeof window < "u" && "GestureEvent" in window;
function t() {
	return typeof navigator > "u" ? !1 : /\b(iPhone|iPad|iPod)\b/.test(navigator.userAgent) ? !0 : navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
//#endregion
export { t as n, e as t };
