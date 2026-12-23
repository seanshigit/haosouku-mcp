// ==UserScript==
// @name         豆瓣电影/剧集直达好搜酷：免费高清在线播放与夸克/115/PikPak网盘检索
// @namespace    https://haosouku.com/
// @version      1.0.0
// @description  在豆瓣电影与电视剧条目页右侧自动插入好搜酷快捷入口，一键直达免费高清在线播放线路、夸克/115/百度/PikPak实测网盘资源与4K磁力搜索。
// @author       Haosouku
// @homepageURL  https://haosouku.com/
// @supportURL   https://haosouku.com/contact
// @match        https://movie.douban.com/subject/*
// @grant        none
// @license      MIT
// @run-at       document-end
// ==/UserScript==

(function () {
  "use strict";

  const match = window.location.pathname.match(/^\/subject\/(\d+)/);
  if (!match) return;
  const subjectId = match[1];
  const rawHeading = document.querySelector("h1 span[property='v:itemreviewed']")?.textContent?.trim() || "";
  const cleanTitle = rawHeading.split(/\s+/)[0] || rawHeading;
  const baseUrl = "https://haosouku.com";
  const utm = "utm_source=greasyfork_userscript&utm_medium=referral&utm_campaign=douban_helper";

  const playUrl = `${baseUrl}/media/${encodeURIComponent(subjectId)}?${utm}#play`;
  const quarkUrl = `${baseUrl}/cloud?q=${encodeURIComponent(cleanTitle)}&platform=quark&${utm}`;
  const pan115Url = `${baseUrl}/cloud?q=${encodeURIComponent(cleanTitle)}&platform=115&${utm}`;
  const pikpakUrl = `${baseUrl}/cloud?q=${encodeURIComponent(cleanTitle)}&platform=pikpak&${utm}`;

  const aside = document.querySelector("#content .aside");
  if (!aside || document.getElementById("haosouku-douban-box")) return;

  const box = document.createElement("div");
  box.id = "haosouku-douban-box";
  box.style.cssText =
    "margin-bottom:20px;padding:14px 16px;border-radius:8px;background:#f7f9fc;border:1px solid #e2e8f0;font-family:system-ui,-apple-system,sans-serif;";

  box.innerHTML = [
    `<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">`,
    `  <strong style="font-size:14px;color:#0f172a;">好搜酷 · 快捷看片与搜盘</strong>`,
    `  <a href="${baseUrl}/?${utm}" target="_blank" rel="noopener noreferrer" style="font-size:12px;color:#2563eb;text-decoration:none;">haosouku.com ↗</a>`,
    `</div>`,
    `<a href="${playUrl}" target="_blank" rel="noopener noreferrer" style="display:block;text-align:center;padding:8px 12px;margin-bottom:10px;border-radius:6px;background:#2563eb;color:#ffffff;font-size:13px;font-weight:600;text-decoration:none;">立即免费在线播放 / 查全网资源</a>`,
    `<div style="display:flex;flex-wrap:wrap;gap:6px;">`,
    `  <a href="${quarkUrl}" target="_blank" rel="noopener noreferrer" style="flex:1;min-width:74px;text-align:center;padding:5px 8px;border-radius:5px;background:#ffffff;border:1px solid #cbd5e1;color:#334155;font-size:12px;text-decoration:none;">夸克网盘</a>`,
    `  <a href="${pan115Url}" target="_blank" rel="noopener noreferrer" style="flex:1;min-width:74px;text-align:center;padding:5px 8px;border-radius:5px;background:#ffffff;border:1px solid #cbd5e1;color:#334155;font-size:12px;text-decoration:none;">115网盘</a>`,
    `  <a href="${pikpakUrl}" target="_blank" rel="noopener noreferrer" style="flex:1;min-width:74px;text-align:center;padding:5px 8px;border-radius:5px;background:#ffffff;border:1px solid #cbd5e1;color:#334155;font-size:12px;text-decoration:none;">PikPak</a>`,
    `</div>`,
  ].join("");

  aside.prepend(box);
})();
