// Fix-up: correct drifted POIs (国际海水浴场 / 布鲁威斯号 / 海驴岛码头 / 金沙滩 / 小五队 / 成山头)
const KEY = "f9f43ed6540f053eb45ae975f1ec7139";

const POIS = [
  ["威海国际海水浴场", "威海"],
  ["布鲁威斯号搁浅巨轮", "威海"],
  ["搁浅货轮布鲁维斯号", "威海"],
  ["海驴岛码头", "威海"],
  ["西霞口", "威海"],
  ["金沙滩海水浴场", "威海"],
  ["小五队", "威海"],
  ["成山头", "威海"],
  ["抱海驿站", "威海"],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function geocode(name, city) {
  const url = `https://restapi.amap.com/v3/place/text?keywords=${encodeURIComponent(name)}&city=${encodeURIComponent(city)}&citylimit=true&offset=5&page=1&output=JSON&key=${KEY}`;
  const res = await fetch(url);
  const j = await res.json();
  if (j.status === "1" && j.pois && j.pois.length > 0) {
    return j.pois.map((p) => ({ q: name, name: p.name, loc: p.location, addr: p.address }));
  }
  return [{ q: name, name: null, raw: j.info }];
}

async function driving(o, d) {
  const url = `https://restapi.amap.com/v3/direction/driving?origin=${o}&destination=${d}&output=JSON&key=${KEY}`;
  const res = await fetch(url);
  const j = await res.json();
  if (j.status === "1" && j.route?.paths?.length) {
    const p = j.route.paths[0];
    return { km: (p.distance / 1000).toFixed(1), min: Math.round(p.duration / 60) };
  }
  return { error: j.info };
}

const results = new Map();
console.log("=== 修正 POI ===");
for (const [name, city] of POIS) {
  const list = await geocode(name, city);
  for (const p of list) console.log(`${p.q}\t=>\t${p.name}\t${p.loc ?? ""}\t${p.addr ?? p.raw}`);
  if (list[0]?.loc) results.set(name, list[0].loc);
  await sleep(120);
}

// manual anchors from previous verified run
const HLF = "122.153991,37.428035"; // 韩乐坊
const JMD = "122.485583,37.448658"; // 鸡鸣岛码头
const NXH = "122.415268,37.404053"; // 那香海

console.log("\n=== 修正车程 ===");
const bw = results.get("布鲁威斯号搁浅巨轮") || results.get("搁浅货轮布鲁维斯号");
const hld = results.get("海驴岛码头") || results.get("西霞口");
if (bw) {
  console.log("韩乐坊->布鲁威斯(成山镇)", JSON.stringify(await driving(HLF, bw)));
  await sleep(120);
  if (hld) console.log("布鲁威斯->海驴岛码头", JSON.stringify(await driving(bw, hld)));
  await sleep(120);
  console.log("鸡鸣岛码头->布鲁威斯", JSON.stringify(await driving(JMD, bw)));
}
if (hld) {
  await sleep(120);
  console.log("韩乐坊->海驴岛码头", JSON.stringify(await driving(HLF, hld)));
}
