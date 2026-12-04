import{t as ot}from"./chunk-BXGWpWk-.js";import{$t as eN,E as DY,F as Hp,It as Zb,Kt as bY,Ln as yl,Nt as Yt,Wt as at,at as QR,bn as rM,bt as WN,en as el,k as EY,mt as Sn,nn as g$1,ot as Qn,rt as Q,z as JR}from"./main-X4CQJRYR.js";var g=class c{constructor(){this.elementRef=g$1(at);this.headings=Q(void 0);this.myValue=`print('hello-world')`;this.fencedValue=`# Greetings

\`\`\`python
print('hello-world')
\`\`\`

The end.`}ngOnInit(){this.setHeadings()}setHeadings(){let d=Array.from(this.elementRef.nativeElement.querySelectorAll(`h2`));this.headings.set(d)}static{this.ɵfac=function(l){return new(l||c)}}static{this.ɵcmp=Qn({type:c,selectors:[[`app-syntax-highlight`]],decls:34,vars:19,consts:[[3,`headings`],[`id`,`getting-started`],[`id`,`auto-detect`],[3,`src`],[`id`,`interpolation`],[3,`emoji`],[`id`,`language-pipe`],[3,`innerHTML`],[`id`,`code-fences`]],template:function(l,p){l&1&&(el(0,`app-scrollspy-nav-layout`,0)(1,`h1`,1),Sn(2,`Syntax Highlight`),Hp(),el(3,`section`)(4,`h2`,2),Sn(5,`Auto-Detect`),Hp(),el(6,`markdown`),Sn(7,"\n      When using the `src` input property to load file remotely, language for syntax highlight will be auto-detected\n      based on the loaded file extension.\n\n      The following example...\n\n      ```html\n      <markdown [src]=\"'app/syntax-highlight/remote/for-loop.js'\"></markdown>\n      ```\n\n      Would render with Javascript syntax highlight based on the `js` file extension.\n\n      The extension is read from the file name only, case-insensitively: the query and the hash are ignored\n      (`file.ts?v=1.2` is `ts`), and both `.md` and `.markdown` files are rendered as Markdown.\n    "),Hp(),yl(8,`markdown`,3),Hp(),el(9,`section`)(10,`h2`,4),Sn(11,`Interpolation`),Hp(),el(12,`markdown`,5),Sn(13,`
      > :bulb: Using interpolation requires the uses of \`ngPreserveWhitespaces\` to keep indentation and spaces untouched
      during compilation.

      When using [interpolation](https://angular.io/guide/template-syntax#interpolation-), the language for code block
      must be specified after the first three backticks.

      \`\`\`\`html
      <markdown ngPreserveWhitespaces>
        \`\`\`typescript
        export function greetings(name: string): string {
          return 'Hello ' + name;
        }
        \`\`\`
      </markdown>
      \`\`\`\`
      ##### _* Characters such as \`<, >, {, }\` directly written in the HTML template file must be escaped
      so that the compiler doesn't try to bind it as regular Angular code_.

      Would render with TypeScript syntax highlight based on the specified \`typescript\` language.
    `),Hp(),el(14,`markdown`),Sn(15,`
      \`\`\`typescript
      export function greetings(name: string): string {
        return 'Hello ' + name;
      }
      \`\`\`
    `),Hp()(),el(16,`section`)(17,`h2`,6),Sn(18,`Language Pipe`),Hp(),el(19,`markdown`),Sn(20,"\n      When using the `markdown` pipe, you can specify the syntax highlight language by chaining the `language` pipe.\n\n      For example, having the python code `print('hello world')` into the `myValue` variable could be parsed specifying\n      the language as follow...\n\n      ````\n      ```html\n      <div [innerHTML]=\"myValue | language : 'python' | markdown | async\"><div>\n      ```\n      ````\n\n      Would render with Python syntax highlight as specified with the `language` pipe in front of the `markdown` pipe.\n    "),Hp(),yl(21,`div`,7),QR(22,`language`),QR(23,`markdown`),QR(24,`async`),Hp(),el(25,`section`)(26,`h2`,8),Sn(27,`Code Fences`),Hp(),el(28,`markdown`),Sn(29,"\n      The code block generated for a non-Markdown `src` file, and by the `language` pipe, uses a fence longer than the\n      longest backtick run of the content, so content that contains a fence is not cut short.\n\n      In the example below, the Markdown source shown with the `language` pipe contains its own code fence.\n    "),Hp(),yl(30,`div`,7),QR(31,`language`),QR(32,`markdown`),QR(33,`async`),Hp()()),l&2&&(Zb(`headings`,p.headings()),Yt(8),Zb(`src`,`app/syntax-highlight/remote/for-loop.js`),Yt(4),Zb(`emoji`,!0),Yt(9),Zb(`innerHTML`,JR(24,10,JR(23,8,eN(22,5,p.myValue,`python`))),rM),Yt(9),Zb(`innerHTML`,JR(33,17,JR(32,15,eN(31,12,p.fencedValue,`markdown`))),rM))},dependencies:[EY,ot,WN,bY,DY],styles:[`[_nghost-%COMP%]{display:block}`]})}};export{g as default};