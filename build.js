const fs = require("fs"), path = require("path");
const list = [];
function scan(parts) {
  for (const e of fs.readdirSync(path.join("images", ...parts), {withFileTypes: true})) {
    if (e.isDirectory()) scan([...parts, e.name]);
    else if (parts.length && /\.(jpe?g|png|gif|webp|svg)$/i.test(e.name))
      list.push({cat: parts[0], sub: parts[1] || "", img: ["images", ...parts, e.name].join("/"),
        title: e.name.replace(/\.[^.]+$/, "").replace(/^\d+[-_. ]+/, "").replace(/[-_]+/g, " ")});
  }
}
scan([]);
list.sort((a, b) => a.img.localeCompare(b.img, undefined, {numeric: true}));
fs.writeFileSync("works.js", "window.WORKS = " + JSON.stringify(list, null, 1) + ";");
console.log(list.length + " works listed");
