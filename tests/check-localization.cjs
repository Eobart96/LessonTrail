const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const script = html => html.match(/<script>([\s\S]*?)<\/script>/)[1];

function element() {
  return {
    children: [], attrs: {}, value: '',
    append(...items) { this.children.push(...items); },
    replaceChildren(...items) { this.children = items; },
    setAttribute(key, value) { this.attrs[key] = value; },
    addEventListener() {},
    click() { this.onclick(); },
    focus() {}
  };
}

async function checkBuilder(file, locale, expected) {
  const html = read(file);
  const nodes = {};
  const byId = id => nodes[id] ??= element();
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  const style = html.match(/<style>([\s\S]*?)<\/style>/)[1];
  const text = {textContent:'Сгенерировать урок'};
  const topicPlaceholder = {placeholder:'Например, как DNS находит адрес сайта?'};
  const storage = new Map();
  let answer = '0';
  let blob;
  let modelRequest;
  const document = {
    body:{classList:{toggle(){}}},
    documentElement:element(), title,
    getElementById:byId, createElement:element,
    querySelector:selector=>selector === 'style' ? {textContent:style} : {},
    querySelectorAll:()=>[topicPlaceholder],
    createTreeWalker() {
      let advanced = false;
      return {currentNode:text, nextNode() { if (advanced) return false; advanced = true; return true; }};
    }
  };
  const formData = class {get() { return answer; }};
  const context = vm.createContext({
    document, location:{search:'?lang='+locale}, URLSearchParams, AbortSignal,
    NodeFilter:{SHOW_TEXT:4,FILTER_ACCEPT:1,FILTER_SKIP:3},
    localStorage:{getItem:key=>storage.get(key), setItem:(key,value)=>storage.set(key,value)},
    FormData:formData, Blob,
    URL:{createObjectURL(result) {blob=result;return 'blob:lesson';}, revokeObjectURL(){}},
    fetch:async (url,{body}) => {
      modelRequest=JSON.parse(JSON.parse(body).messages[1].content);
      const lesson=vm.runInContext('localizedDemo(language, "beginner")',context);
      return {ok:true,json:async()=>({choices:[{message:{content:JSON.stringify(lesson)}}]})};
    }
  });
  vm.runInContext(script(html),context);
  assert.equal(document.documentElement.lang,locale);
  assert.equal(text.textContent,expected.generate);
  assert.match(topicPlaceholder.placeholder,expected.placeholder);
  byId('example').click();
  assert.match(byId('topic').value,expected.example);
  byId('mode').value='demo';
  byId('explanation').value='child';
  byId('theme').value='light';
  await byId('builder').onsubmit({preventDefault(){}});
  const exported=await blob.text();
  assert.match(exported,new RegExp('<html lang="'+locale+'"'));
  assert.match(exported,/Phone layout/);
  vm.runInNewContext(script(exported),{document,FormData:formData});
  assert.match(document.title,expected.example);
  const [start,guide,,,practice,navigation]=byId('lesson').children;
  assert.equal(start.textContent,expected.start);
  start.click();
  for(let i=0;i<7;i++)navigation.children[1].click();
  practice.onsubmit({preventDefault(){}});
  assert.match(practice.children.at(-1).textContent,expected.retry);
  answer='1';
  practice.onsubmit({preventDefault(){}});
  navigation.children[1].click();
  assert.equal(guide.children[0].textContent,expected.done);

  byId('mode').value='api';
  byId('mode').onchange();
  byId('endpoint').value='http://localhost/v1/chat/completions';
  byId('model').value='mock';
  await byId('builder').onsubmit({preventDefault(){}});
  assert.equal(modelRequest.language,expected.language);
  assert.equal(modelRequest.style,'child');
  const next=locale==='en'?'sk':'en';
  byId('language').value=next;
  byId('language').onchange();
  assert.equal(storage.get('lesson-language'),next);
  assert.equal(document.documentElement.lang,next);
  assert.equal(byId('result').hidden,true);

  for(const styleName of ['auto','child','beginner','technical']){
    const data=vm.runInContext(`validateLesson(localizedDemo("${locale}","${styleName}"))`,context);
    assert.equal(data.sections.length,7);
  }
}

async function main() {
  const locales = {
    ru:{generate:'Сгенерировать урок',placeholder:/Например/,example:/Как DNS/,start:'Начать пошаговый урок',retry:/Пока неверно/,done:'Урок пройден.',language:'Russian'},
    en:{generate:'Generate lesson',placeholder:/For example/,example:/How (?:does )?DNS/,start:'Start the guided lesson',retry:/Not quite/,done:'Lesson completed.',language:'English'},
    sk:{generate:'Vygenerovať lekciu',placeholder:/Napríklad/,example:/Ako DNS/,start:'Spustiť sprievodcu lekciou',retry:/Zatiaľ nesprávne/,done:'Lekcia je hotová.',language:'Slovak'}
  };
  for(const file of ['prototip.html','standalone.html']){
    for(const [locale,expected] of Object.entries(locales)){
      await checkBuilder(file,locale,expected);
      assert.match(read('index.html'),new RegExp('standalone.html\\?lang='+locale));
      console.log('PASS '+file+' / '+locale);
    }
  }
  for(const file of ['README.md','README.en.md','README.sk.md']){
    for(const [,target] of read(file).matchAll(/\]\(([^)]+)\)/g)){
      if(!/^https?:/.test(target)) assert.ok(fs.existsSync(path.join(root,target.split(/[?#]/)[0])),target);
    }
  }
}

main().catch(error=>{console.error(error);process.exitCode=1;});
