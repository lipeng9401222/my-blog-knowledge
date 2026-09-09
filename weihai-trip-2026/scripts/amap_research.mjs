// Amap research: verify POI coordinates + driving matrix for Weihai trip
const KEY = "f9f43ed6540f053eb45ae975f1ec7139";

const POIS = [
  ["东台市人民政府", "盐城"],
  ["连云港站", "连云港"],
  ["威海站", "威海"],
  ["韩乐坊", "威海"],
  ["半月湾", "威海"],
  ["猫头山", "威海"],
  ["海源公园", "威海"],
  ["葡萄滩海水浴场", "威海"],
  ["金沙滩海水浴场", "威海"],
  ["国际海水浴场", "威海"],
  ["火炬八街", "威海"],
  ["孙家疃", "威海"],
  ["悦海公园", "威海"],
  ["威海公园", "威海"],
  ["威高广场", "威海"],
  ["刘公岛客运中心", "威海"],
  ["那香海", "威海"],
  ["布鲁威斯号", "威海"],
  ["鸡鸣岛", "威海"],
  ["海驴岛", "威海"],
  ["古陌隧道", "威海"],
  ["东城路夜市", "威海"],
  ["里口山风景名胜区", "威海"],
];

const ROUTES = [
  ["东台->连云港站", "东台市人民政府|盐城", "连云港站|连云港"],
  ["连云港站->东台", "连云港站|连云港", "东台市人民政府|盐城"],
  ["威海站->韩乐坊", "威海站|威海", "韩乐坊|威海"],
  ["韩乐坊->半月湾", "韩乐坊|威海", "半月湾|威海"],
  ["半月湾->猫头山", "半月湾|威海", "猫头山|威海"],
  ["猫头山->金沙滩", "猫头山|威海", "金沙滩海水浴场|威海"],
  ["韩乐坊->布鲁威斯号", "韩乐坊|威海", "布鲁威斯号|威海"],
  ["布鲁威斯->海驴岛", "布鲁威斯号|威海", "海驴岛|威海"],
  ["海驴岛->鸡鸣岛", "海驴岛|威海", "鸡鸣岛|威海"],
  ["鸡鸣岛->那香海", "鸡鸣岛|威海", "那香海|威海"],
  ["那香海->韩乐坊", "那香海|威海", "韩乐坊|威海"],
  ["威高广场->海源公园", "威高广场|威海", "海源公园|威海"],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function geocode(name, city) {
  const url = `https://restapi.amap.com/v3/place/text?keywords=${encodeURIComponent(name)}&city=${encodeURIComponent(city)}&citylimit=true&offset=3&page=1&output=JSON&key=${KEY}`;
  const res = await fetch(url);
  const j = await res.json();
  if (j.status === "1" && j.pois && j.pois.length > 0) {
    const p = j.pois[0];
    return { query: name, name: p.name, addr: p.address, location: p.location };
  }
  return { query: name, name: null, location: null, raw: j.info };
}

async function driving(fromSpec, toSpec, coordMap) {
  const [fromName] = fromSpec.split("|");
  const [toName] = toSpec.split("|");
  const o = coordMap.get(fromName);
  const d = coordMap.get(toName);
  if (!o || !d) return { from: fromName, to: toName, error: "no coord" };
  const url = `https://restapi.amap.com/v3/direction/driving?origin=${o}&destination=${d}&output=JSON&key=${KEY}`;
  const res = await fetch(url);
  const j = await res.json();
  if (j.status === "1" && j.route && j.route.paths && j.route.paths.length > 0) {
    const p = j.route.paths[0];
    return {
      from: fromName,
      to: toName,
      km: (p.distance / 1000).toFixed(1),
      min: Math.round(p.duration / 60),
    };
  }
  return { from: fromName, to: toName, error: j.info };
}

const coordMap = new Map();
console.log("=== POI 坐标核实 ===");
for (const [name, city] of POIS) {
  const g = await geocode(name, city);
  if (g.location) {
    coordMap.set(name, g.location);
    console.log(`${name}\t=>\t${g.name}\t${g.location}\t${g.addr}`);
  } else {
    console.log(`${name}\t=>\tNOT FOUND (${g.raw})`);
  }
  await sleep(120);
}

console.log("\n=== 自驾车程矩阵 ===");
for (const [label, fromSpec, toSpec] of ROUTES) {
  const r = await driving(fromSpec, toSpec, coordMap);
  if (r.error) console.log(`${label}\tERROR ${r.error}`);
  else console.log(`${label}\t${r.km} km\t约 ${r.min} 分钟`);
  await sleep(120);
}
