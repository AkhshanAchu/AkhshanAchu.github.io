// 8x8 pixel icons rendered to inline SVG.
// Palette: y yellow, o orange, g green, k near-black, w white, p magenta, c cyan, r red, . transparent
(function () {
  const PAL = { y: "#ffd23f", o: "#c77d00", g: "#39ff14", k: "#0b0b1a", w: "#f4f4f4", p: "#ff4fd8", c: "#00e5ff", r: "#ff3b3b" };
  const ICONS = {
    trophy: ["yyyyyyyy","y.yyyy.y","y.yyyy.y",".yyyyyy.","..yyyy..","...yy...","..yyyy..",".oooooo."],
    chip:   [".g.g.g.g","gggggggg",".gkkkkg.","ggkwwkgg",".gkwwkg.","ggkkkkgg","gggggggg",".g.g.g.g"],
    brain:  ["..pppp..",".pp.pppp","pppp.ppp","pp.ppp.p","ppp.pppp",".pppp.p.","..pp....","..pp...."],
    eye:    ["........","..wwww..",".wwccww.","wwckkcww","wwckkcww",".wwccww.","..wwww..","........"],
    target: ["..rrrr..",".r....r.","r..rr..r","r.r..r.r","r.r..r.r","r..rr..r",".r....r.","..rrrr.."],
    wave:   ["........",".cc.....","c..c....","....c..c",".....cc.","........","cccccccc","........"],
    chat:   [".gggggg.","gggggggg","gkgkgkgg","gggggggg",".gggggg.","..gg....",".g......","........"],
    dna:    ["p......c",".p....c.","..pwwc..","...pc...","...cp...","..cwwp..",".c....p.","c......p"],
    scroll: [".yyyyyy.","yywwwwyy",".wkkkkw.",".wwwwww.",".wkkkww.",".wwwwww.","yywwwwyy",".yyyyyy."],
    gamepad:["........",".pppppp.","pkpppprp","kkkppypp","pkpppprp",".pppppp.",".pp..pp.","........"],
    mic:    ["...ww...","..wwww..","..wkkw..","..wwww..",".w.ww.w.","..wwww..","...ww...","..wwww.."],
    image:  ["wwwwwwww","wcccccyw","wccccccw","wcgccccw","wggg.c.w","wgggg..w","wwwwwwww","........"],
    star:   ["...yy...","...yy...","yyyyyyyy",".yyyyyy.","..yyyy..",".yy..yy.","yy....yy","........"],
    heart:  [".rr..rr.","rrrrrrrr","rrrrrrrr",".rrrrrr.","..rrrr..","...rr...","........","........"],
    coin:   ["..yyyy..",".yoooyy.","yyoyyyyy","yyoyyyyy","yyoyyyyy","yyoyyyyy",".yoooyy.","..yyyy.."]
  };

  function iconSVG(name, size, label) {
    const grid = ICONS[name] || ICONS.star;
    let rects = "";
    grid.forEach((row, y) => {
      [...row].forEach((ch, x) => {
        if (ch !== ".") rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${PAL[ch]}"/>`;
      });
    });
    const aria = label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`;
    return `<svg class="px-icon" ${aria} width="${size}" height="${size}" viewBox="0 0 8 8" shape-rendering="crispEdges">${rects}</svg>`;
  }

  window.ICONS = ICONS;
  window.iconSVG = iconSVG;
})();
