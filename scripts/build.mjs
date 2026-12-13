import { rmSync, readFileSync } from "node:fs";
import sharp from "sharp";
rmSync("_site",{recursive:true,force:true});
const logo=await sharp(readFileSync("src/assets/brand/paper.svg")).resize({width:850}).png().toBuffer();
await sharp({create:{width:1200,height:630,channels:4,background:"#183047"}}).composite([{input:logo,gravity:"centre"}]).png().toFile("src/assets/social.png");
