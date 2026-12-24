// Bloom English | PC 版への「生徒・保護者の声」の取り込み
// プロジェクトのルートで node <このファイル> を実行。GitHub への送信は PUSH 入力時のみ。
// ファイルの復旧用コピーは OS の一時フォルダに保存。main、作業ブランチ、通常のステージは変更しない。
"use strict";
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const cp = require("node:child_process");
const readline = require("node:readline/promises");
const base = "be32cdf5a902dd2258c5acb4deec4fd5016ac4d9";
const remote = "https://github.com/gucchie1192/bloom_web.git";
const page = "app/page.tsx";
const section = "components/sections/TestimonialsSection.tsx";
const data = "data/testimonials.ts";
const source = {
  "base": {
    "components/sections/TestimonialsSection.tsx": "import TestimonialCard from \"@/components/cards/TestimonialCard\";\nimport { testimonials } from \"@/data/testimonials\";\n\nexport default function TestimonialsSection() {\n  return (\n    <section className=\"py-16 md:py-20 bg-gray-50\">\n      <div className=\"container mx-auto px-4\">\n        <h2 className=\"text-3xl md:text-4xl font-bold text-center mb-4\">生徒の声</h2>\n        <p className=\"text-center text-gray-600 mb-12\">実際に通う生徒からのメッセージ</p>\n        \n        <div className=\"grid grid-cols-1 md:grid-cols-3 gap-8\">\n          {testimonials.map((testimonial) => (\n            <TestimonialCard\n              key={testimonial.id}\n              studentName={testimonial.studentName}\n              grade={testimonial.grade}\n              comment={testimonial.comment}\n              rating={testimonial.rating}\n            />\n          ))}\n        </div>\n      </div>\n    </section>\n  );\n}",
    "data/testimonials.ts": "import { Testimonial } from '@/types';\n\nexport const testimonials: Testimonial[] = [\n  {\n    id: 'testimonial1',\n    studentName: 'Aさん（高校3年生）',\n    grade: '高校3年生',\n    comment: '4技能のバランスが良くて、試験だけでなく実践的な英語力が身につきました。TOEICも200点アップしました！',\n    rating: 5,\n  },\n  {\n    id: 'testimonial2',\n    studentName: 'Bさん（社会人）',\n    grade: '社会人',\n    comment: 'ビジネス英語コースで、会議やメールでの英語力が格段に向上。ネイティブ講師の指導がとても自然で役立ちました。',\n    rating: 5,\n  },\n  {\n    id: 'testimonial3',\n    studentName: 'Cさん（大学生）',\n    grade: '大学生',\n    comment: '留学準備コースで、発音と会話力が向上。カナダ留学が決まり、自信を持って渡航できました。',\n    rating: 5,\n  },\n  {\n    id: 'testimonial4',\n    studentName: 'Dさん（中学2年生）',\n    grade: '中学2年生',\n    comment: '基礎コースで英語の楽しさに気づきました。先生が優しくて、わからないところを丁寧に教えてくれます。',\n    rating: 5,\n  },\n  {\n    id: 'testimonial5',\n    studentName: 'Eさん（会社員）',\n    grade: '会社員',\n    comment: 'オンラインでも対面と同じクオリティのレッスンが受けられて便利。仕事と両立しながら英語力を伸ばせました。',\n    rating: 5,\n  },\n  {\n    id: 'testimonial6',\n    studentName: 'Fさん（高校1年生）',\n    grade: '高校1年生',\n    comment: '定期テストの英語の成績が80点以上になりました。4技能をバランスよく学べるのが良いと思います。',\n    rating: 5,\n  },\n];"
  },
  "pr": {
    "components/sections/TestimonialsSection.tsx": "import { publishedTestimonials } from \"@/data/testimonials\";\n\nexport default function TestimonialsSection() {\n  return (\n    <section\n      id=\"voices\"\n      aria-labelledby=\"voices-heading\"\n      className=\"scroll-mt-28 bg-[#FFFDF8] px-6 py-12 sm:px-8 sm:py-16\"\n    >\n      <div className=\"mx-auto max-w-5xl\">\n        <div className=\"mb-8 text-center sm:mb-10\">\n          <h2\n            id=\"voices-heading\"\n            className=\"text-3xl font-bold text-[#5F8A32] md:text-4xl\"\n          >\n            生徒・保護者の声\n          </h2>\n          <div\n            aria-hidden=\"true\"\n            className=\"mx-auto mt-4 h-1 w-16 rounded-full bg-[#F26A1B]\"\n          />\n        </div>\n\n        <div className=\"space-y-6\">\n          {publishedTestimonials.map((testimonial) => (\n            <article\n              key={testimonial.id}\n              aria-labelledby={testimonial.id}\n              className=\"rounded-3xl border border-[#E5E8D9] bg-white p-6 shadow-sm sm:p-10\"\n            >\n              <header className=\"border-b border-[#E5E8D9] pb-5\">\n                <p className=\"mb-2 text-sm font-bold text-[#5F8A32]\">\n                  回答者\n                </p>\n                <h3\n                  id={testimonial.id}\n                  className=\"text-xl font-bold text-[#5F8A32] sm:text-2xl\"\n                >\n                  {testimonial.respondent}\n                </h3>\n              </header>\n              <div className=\"mt-6\">\n                <p className=\"mb-3 text-sm font-bold text-[#5F8A32]\">感想</p>\n                <blockquote className=\"space-y-5 text-base leading-loose text-[#374151] sm:text-[17px]\">\n                  {testimonial.paragraphs.map((paragraph) => (\n                    <p key={paragraph}>{paragraph}</p>\n                  ))}\n                </blockquote>\n              </div>\n            </article>\n          ))}\n        </div>\n      </div>\n    </section>\n  );\n}\n",
    "data/testimonials.ts": "import { Testimonial } from '@/types';\n\nexport const testimonials: Testimonial[] = [\n  {\n    id: 'testimonial1',\n    studentName: 'Aさん（高校3年生）',\n    grade: '高校3年生',\n    comment: '4技能のバランスが良くて、試験だけでなく実践的な英語力が身につきました。TOEICも200点アップしました！',\n    rating: 5,\n  },\n  {\n    id: 'testimonial2',\n    studentName: 'Bさん（社会人）',\n    grade: '社会人',\n    comment: 'ビジネス英語コースで、会議やメールでの英語力が格段に向上。ネイティブ講師の指導がとても自然で役立ちました。',\n    rating: 5,\n  },\n  {\n    id: 'testimonial3',\n    studentName: 'Cさん（大学生）',\n    grade: '大学生',\n    comment: '留学準備コースで、発音と会話力が向上。カナダ留学が決まり、自信を持って渡航できました。',\n    rating: 5,\n  },\n  {\n    id: 'testimonial4',\n    studentName: 'Dさん（中学2年生）',\n    grade: '中学2年生',\n    comment: '基礎コースで英語の楽しさに気づきました。先生が優しくて、わからないところを丁寧に教えてくれます。',\n    rating: 5,\n  },\n  {\n    id: 'testimonial5',\n    studentName: 'Eさん（会社員）',\n    grade: '会社員',\n    comment: 'オンラインでも対面と同じクオリティのレッスンが受けられて便利。仕事と両立しながら英語力を伸ばせました。',\n    rating: 5,\n  },\n  {\n    id: 'testimonial6',\n    studentName: 'Fさん（高校1年生）',\n    grade: '高校1年生',\n    comment: '定期テストの英語の成績が80点以上になりました。4技能をバランスよく学べるのが良いと思います。',\n    rating: 5,\n  },\n];\n\n// 掲載用の感想。回答者から提供された原文を段落ごとに管理します。\nexport const publishedTestimonials = [\n  {\n    id: \"parent-junior-high-2\",\n    respondent: \"中学2年生の保護者\",\n    paragraphs: [\n      \"以前は英語が嫌いで苦手意識もありましたが、先生の丁寧で工夫されたご指導のおかげで、今では苦手意識がなくなり、前向きに勉強に取り組めるようになりました。動画など、さまざまな教材を取り入れた楽しい授業のおかげで、授業を楽しみにしています。\",\n      \"気持ちや学習意欲に波があり、難しい面もある子ですが、その時々の様子に合わせて上手に対応してくださり、いつも感謝しています。子供の気持ちに寄り添いながら、英語の楽しさを教えてくださる先生に出会えて本当によかったです。\",\n    ],\n  },\n];\n"
  }
};
const clean = s => s.replace(/^\uFEFF/, "").replace(/\r\n/g,"\n").trimEnd();
const check = (test, message) => { if (!test) throw Error(message); };
const read = p => fs.readFileSync(p,"utf8");
const exists = p => fs.existsSync(p);
function home(text) {
  let s = clean(text);
  s=s.replace(/^[ \t]*\{\/\*\s*<TestimonialsSection\s*\/>\s*\*\/\}[ \t]*\n/gm,"");
  const course = /^([ \t]*)<CourseSection\s*\/>[ \t]*$/gm;
  const entry = /^[ \t]*<TestimonialsSection\s*\/>[ \t]*\n/gm;
  const imp = /^import\s+TestimonialsSection\s+from\s+["'][^"']*\/TestimonialsSection["'];?[ \t]*$/gm;
  check((s.match(course)||[]).length===1 && (s.match(entry)||[]).length<=1,
    "app/page.tsx でコース一覧の位置を特定できません。変更はしていません。");
  s = s.replace(entry,"");
  check(!/<TestimonialsSection\b|生徒・保護者の声|id=["']voices["']/.test(s),
    "別の感想欄があります。二重掲載を防ぐため停止しました。");
  if (!imp.test(s)) {
    check(!/\bTestimonialsSection\b/.test(s), "既存の感想欄の読み込み方法を確認してください。");
    const anchor=/^import\s+CourseSection\s+from\s+["'][^"']+["'];?[ \t]*$/m;
    check(anchor.test(s), "コース一覧の import が見つかりません。");
    s=s.replace(anchor, '$&\nimport TestimonialsSection from "@/components/sections/TestimonialsSection";');
  }
  return s.replace(course, '$&\n$1<TestimonialsSection />')+"\n";
}
function plan() {
  const edits=[];
  for (const file of [page,section,data]) {
    let dir = file;
    while(dir!==".") {
      if(exists(dir)) check(!fs.lstatSync(dir).isSymbolicLink(), "リンク先には書き込めません。"+dir);
      dir=path.dirname(dir);
    }
    const old=exists(file)?read(file):null;
    if(old!==null) check(!old.includes("\uFFFD"), "UTF-8 で読み込めません。"+file);
    let next;
    if(file===page) {
      check(old!==null,"app/page.tsx がありません。プロジェクトのルートで実行してください。");
      next=home(old);
    } else {
      if(old!==null && clean(old)===clean(source.pr[file])) continue;
      check(old===null || clean(old)===clean(source.base[file]),
        file+" にPC固有の編集があります。上書きせず停止しました。");
      next=source.pr[file];
      if(file===data && old===null) next=next.slice(next.indexOf("export const publishedTestimonials"));
    }
    if(old!==null && clean(old)===clean(next)) continue;
    const after=(old?.startsWith("\uFEFF")?"\uFEFF":"")+clean(next)+"\n";
    edits.push({file,old,after:old?.includes("\r\n")?after.replace(/\n/g,"\r\n"):after});
  }
  return edits;
}
function run(program,args,env=process.env,inherit=false) {
  const result=cp.spawnSync(program,args,{encoding:"utf8",stdio:inherit?"inherit":["inherit","pipe","inherit"],env,maxBuffer:16*1024*1024});
  if(result.error) throw result.error;
  check(result.status===0,program+" "+args[0]+" が失敗しました。");
  return result.stdout?.trim()||"";
}
function saveAndBuild(edits,tmp) {
  const applied=[];
  try {
    for(const {file,old} of edits) if(old!==null) {
      const dest=path.join(tmp,"original",file);
      fs.mkdirSync(path.dirname(dest),{recursive:true});
      fs.copyFileSync(file,dest,fs.constants.COPYFILE_EXCL);
    }
    for(const edit of edits) {
      const {file,old,after}=edit;
      check((exists(file)?read(file):null)===old, "作業中に変更されました。"+file);
      fs.mkdirSync(path.dirname(file),{recursive:true});
      fs.writeFileSync(file,after,{flag:old===null?"wx":"w"});
      applied.push(edit);
      console.log("取り込み",file);
    }
    console.log("ビルドを実行します。");
    if(process.platform==="win32") run("cmd.exe",["/d","/c","npm run build"],process.env,true);
    else run("npm",["run","build"],process.env,true);
    const html=".next/server/app/index.html";
    check(exists(html),"トップページの静的HTMLを確認できません。");
    const content=read(html).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"");
    const quote=content.match(/<section\b[^>]*\bid="voices"[^>]*>([\s\S]*?)<\/section>/);
    const paragraphs = Array.from(source.pr[data].matchAll(/^\s+"([^"\n]{60,})",?\s*$/gm),m=>m[1]);
    check(quote && (content.match(/id="voices"/g)||[]).length===1 && paragraphs.length===2 &&
      ["生徒・保護者の声","中学2年生の保護者",...paragraphs].every(t=>quote[1].includes(t)),
      "生成されたページで感想の全文を確認できません。");
    console.log("BUILD OK | 感想の全文と重複がないことを確認しました。");
  } catch(e) {
    for(const {file,old,after} of applied.reverse()) {
      if(!exists(file)||read(file)!==after) {console.error("自動復元を見送りました。",file); continue;}
      if(old===null) fs.unlinkSync(file); else fs.writeFileSync(file,old);
    }
    throw e;
  }
}
async function sync(tmp) {
  const env={...process.env,GIT_INDEX_FILE:path.join(tmp,"sync-index")};
  const git=(...a)=>run("git",a,env);
  check(path.resolve(git("rev-parse","--show-toplevel"))===process.cwd(),"Gitのルートを確認してください。");
  const origin=git("remote","get-url","origin").replace(/\.git\/?$/,"");
  check(/^(https:\/\/github\.com\/|git@github\.com:)gucchie1192\/bloom_web$/i.test(origin),"origin が対象のリポジトリと一致しません。");
  const url=origin.startsWith("git@")?origin+".git":remote;
  git("fetch","--no-tags",url,"refs/heads/main");
  check(git("rev-parse","FETCH_HEAD")===base,"GitHub の main が更新されています。送信前に差分を確認してください。");
  git("read-tree",base);
  const roots=["app","components","data","types","public","lib","styles","hooks","utils","src","package.json","package-lock.json","tsconfig.json","next.config.ts","next.config.js","next.config.mjs","postcss.config.mjs","tailwind.config.ts","eslint.config.mjs","vercel.json","middleware.ts","proxy.ts"];
  const allowed=roots.filter(p=>exists(p));
  git("add","-A","--",...allowed);
  const changed=git("diff","--cached","--name-only","--no-renames","-z",base).split("\0").filter(Boolean);
  check(changed.length>0,"送信する変更がありません。");
  for (const f of changed) {
    check(!/(^|\/)(\.|node_modules\/)|(?:secret|credential|private[-_]?key|backup|\.bak\b|\.pem\b|\.env\b)/i.test(f) &&
      /\.(tsx?|jsx?|mjs|cjs|css|scss|json|png|jpe?g|svg|ico|gif|webp|avif|woff2?|ttf|otf|webmanifest|txt|xml)$/i.test(f),
      "送信対象を確認してください。"+f);
    if(!exists(f)) continue;
    check(fs.lstatSync(f).isFile() && fs.statSync(f).size<50*1024*1024,"送信対象を確認してください。"+f);
    if(/\.(tsx?|jsx?|mjs|cjs|json|txt|xml|svg|css|scss)$/i.test(f)) {
      check(!/BEGIN [A-Z ]*PRIVATE KEY|(?:gh[pousr]_|github_pat_|sk-(?:live-|proj-)?)[\w-]{20,}|AKIA[0-9A-Z]{16}|(?:api[_-]?key|secret|password|token)\s*[:=]\s*["'][^"']{10,}["']/i.test(read(f)),
       "機密情報の可能性があります。送信を中止しました。"+f);
    }
  }
  console.log(git("-c","core.quotePath=false","diff","--cached","--name-status","--no-renames",base));
  const branch="sync/bloom-voices-"+new Date().toISOString().replace(/\D/g,"").slice(0,14);
  console.log("送信先 gucchie1192/bloom_web の新規ブランチ "+branch);
  console.log("上の差分にはPCでの未コミットの変更も含まれます。公開してよいソース・素材だけか確認してください。");
  const rl=readline.createInterface({input:process.stdin,output:process.stdout});
  let reply;
  try { reply=await rl.question("GitHubに送る場合は PUSH と入力してください。EnterのみでPCへの反映までで終了します。\n> "); }
  finally { rl.close(); }
  if(reply.trim()!=="PUSH") { console.log("PCへの反映のみ完了。GitHubには送信していません。"); return; }
  const tree=git("write-tree");
  const commit=git("commit-tree",tree,"-p",base,"-m","Sync current Bloom English site and add parent testimonial");
  git("push",url,commit+":refs/heads/"+branch);
  check(git("ls-remote",url,"refs/heads/"+branch).split(/\s+/)[0]===commit,"送信後の確認ができません。");
  console.log("SYNC OK | "+branch+" | "+commit);
}
async function main() {
  const pkg=JSON.parse(read("package.json").replace(/^\uFEFF/,""));
  check(pkg.name==="bloom_web" && pkg.scripts?.build==="next build" && !pkg.scripts.prebuild && !pkg.scripts.postbuild,"bloom_web の package.json と build 設定を確認してください。");
  check(exists("node_modules/next/package.json"),"Next.js がありません。依存パッケージを確認してください。");
  check(!exists("src/app/page.tsx"),"トップページの位置を確認してください。");
  const edits=plan();
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"bloom-voices-"));
  console.log("作業・バックアップ先",tmp);
  saveAndBuild(edits,tmp);
  console.log("PCへの反映は完了しました。ここからGitHubの同期を準備します。");
  await sync(tmp);
}
if (require.main===module) main().catch(e=>{console.error("停止 | "+e.message);process.exitCode=1;});
module.exports={home,plan,saveAndBuild,sync};
